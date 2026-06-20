import { NextRequest, NextResponse } from 'next/server';

import { pool } from '@/lib/db';
import { ReservationSchema } from '@/lib/schemas';

type Context = { params: Promise<{ id: string }> };

export async function DELETE(_request: NextRequest, context: Context) {
  const { id: rawId } = await context.params;
  const id = Number(rawId);

  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ error: 'ID inválido' }, { status: 400 });
  }

  const client = await pool.connect();
  try {
    const result = await client.query(
      'DELETE FROM reservations WHERE id = $1 RETURNING id',
      [id],
    );
    if (!result.rowCount) {
      return NextResponse.json({ error: 'Reserva no encontrada' }, { status: 404 });
    }
    return NextResponse.json({ data: { deleted: true } });
  } catch {
    return NextResponse.json({ error: 'Error interno' }, { status: 500 });
  } finally {
    client.release();
  }
}

export async function PUT(request: NextRequest, context: Context) {
  const { id: rawId } = await context.params;
  const id = Number(rawId);

  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ error: 'ID inválido' }, { status: 400 });
  }

  const parsed = ReservationSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const { userId, spaceId, startTime, endTime } = parsed.data;
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    const existing = await client.query<{ id: number }>(
      'SELECT id FROM reservations WHERE id = $1 FOR UPDATE',
      [id],
    );
    if (!existing.rowCount) {
      await client.query('ROLLBACK');
      return NextResponse.json({ error: 'Reserva no encontrada' }, { status: 404 });
    }

    const overlap = await client.query<{ id: number }>(
      `SELECT id FROM reservations
       WHERE space_id = $1 AND id != $4
         AND start_time < $3 AND end_time > $2
       LIMIT 1`,
      [spaceId, startTime, endTime, id],
    );
    if (overlap.rowCount) {
      await client.query('ROLLBACK');
      return NextResponse.json({ error: 'Ya existe una reserva que se solapa' }, { status: 409 });
    }

    const updated = await client.query<{ id: number; start_time: string; end_time: string }>(
      `UPDATE reservations
       SET user_id = $1, space_id = $2, start_time = $3, end_time = $4
       WHERE id = $5
       RETURNING id, start_time, end_time`,
      [userId, spaceId, startTime, endTime, id],
    );

    await client.query('COMMIT');
    return NextResponse.json({ data: updated.rows[0] });
  } catch {
    await client.query('ROLLBACK');
    return NextResponse.json({ error: 'Error interno' }, { status: 500 });
  } finally {
    client.release();
  }
}
