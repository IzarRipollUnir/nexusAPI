import { NextResponse } from 'next/server';

import { query } from '@/lib/db';

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const { id: rawId } = await context.params;
  const userId = Number(rawId);

  if (!Number.isInteger(userId) || userId <= 0) {
    return NextResponse.json({ error: 'ID inválido' }, { status: 400 });
  }

  const users = await query<{ id: number; name: string; email: string }>(
    'SELECT id, name, email FROM users WHERE id = $1',
    [userId],
  );

  if (!users.length) {
    return NextResponse.json({ error: 'Usuario no encontrado' }, { status: 404 });
  }

  const rows = await query<{
    purchase_id: number;
    purchase_created_at: string;
    item_id: number;
    item_title: string;
    item_author: string;
    quantity: number;
    price_at_time: string;
  }>(
    `SELECT
       p.id AS purchase_id,
       p.created_at AS purchase_created_at,
       i.id AS item_id,
       i.title AS item_title,
       i.author AS item_author,
       pi.quantity,
       pi.price_at_time::text AS price_at_time
     FROM purchases p
     JOIN purchase_items pi ON pi.purchase_id = p.id
     JOIN items i ON i.id = pi.item_id
     WHERE p.user_id = $1
     ORDER BY p.created_at DESC, p.id DESC, pi.id ASC`,
    [userId],
  );

  const purchasesMap = new Map<
    number,
    {
      id: number;
      createdAt: string;
      total: number;
      items: Array<{
        itemId: number;
        title: string;
        author: string;
        quantity: number;
        priceAtTime: string;
      }>;
    }
  >();

  for (const row of rows) {
    const currentPurchase = purchasesMap.get(row.purchase_id) ?? {
      id: row.purchase_id,
      createdAt: row.purchase_created_at,
      total: 0,
      items: [],
    };

    currentPurchase.total += Number(row.price_at_time) * row.quantity;
    currentPurchase.items.push({
      itemId: row.item_id,
      title: row.item_title,
      author: row.item_author,
      quantity: row.quantity,
      priceAtTime: row.price_at_time,
    });
    purchasesMap.set(row.purchase_id, currentPurchase);
  }

  return NextResponse.json({ data: [...purchasesMap.values()] });
}