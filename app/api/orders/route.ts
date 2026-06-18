import { NextRequest, NextResponse } from 'next/server';

import { pool, query } from '@/lib/db';
import { PurchaseSchema } from '@/lib/schemas';

export async function POST(request: NextRequest) {
  const parsed = PurchaseSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const { userId, items } = parsed.data;
  const client = await pool.connect();

  try {
    const users = await query<{ id: number }>('SELECT id FROM users WHERE id = $1', [userId]);
    if (!users.length) {
      return NextResponse.json({ error: 'Usuario no encontrado' }, { status: 404 });
    }

    const normalizedItems = new Map<number, number>();
    for (const item of items) {
      normalizedItems.set(item.itemId, (normalizedItems.get(item.itemId) ?? 0) + item.quantity);
    }

    const itemIds = [...normalizedItems.keys()];
    const itemRows = await client.query<{ id: number; price: string }>(
      'SELECT id, price::text AS price FROM items WHERE id = ANY($1::int[])',
      [itemIds],
    );

    if (itemRows.rowCount !== itemIds.length) {
      return NextResponse.json({ error: 'Algún artículo no existe' }, { status: 404 });
    }

    await client.query('BEGIN');

    const purchaseResult = await client.query<{ id: number; created_at: string }>(
      'INSERT INTO purchases (user_id) VALUES ($1) RETURNING id, created_at',
      [userId],
    );

    const purchase = purchaseResult.rows[0];
    let total = 0;
    const responseItems: Array<{ itemId: number; quantity: number }> = [];

    for (const [itemId, quantity] of normalizedItems) {
      const item = itemRows.rows.find((row) => row.id === itemId);
      if (!item) {
        throw new Error(`ITEM_NOT_FOUND:${itemId}`);
      }

      const unitPrice = Number(item.price);
      total += unitPrice * quantity;
      responseItems.push({ itemId, quantity });

      await client.query(
        `INSERT INTO purchase_items (purchase_id, item_id, quantity, price_at_time)
         VALUES ($1, $2, $3, $4)`,
        [purchase.id, itemId, quantity, unitPrice],
      );
    }

    await client.query('COMMIT');

    return NextResponse.json(
      {
        data: {
          id: purchase.id,
          createdAt: purchase.created_at,
          total: Number(total.toFixed(2)),
          items: responseItems,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    await client.query('ROLLBACK');
    if (error instanceof Error && error.message.startsWith('ITEM_NOT_FOUND')) {
      return NextResponse.json({ error: 'Algún artículo no existe' }, { status: 404 });
    }
    return NextResponse.json({ error: 'Error interno' }, { status: 500 });
  } finally {
    client.release();
  }
}