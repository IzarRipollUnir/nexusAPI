import { NextRequest, NextResponse } from 'next/server';

import { pool, query } from '@/lib/db';
import { ReservationSchema } from '@/lib/schemas';

export async function GET(request: NextRequest) {
  const userId = request.nextUrl.searchParams.get('userId');
  const id = userId ? Number(userId) : NaN;

  if (!Number.isFinite(id) || id <= 0) {
    return NextResponse.json({ error: 'userId inválido' }, { status: 400 });
  }

  const rows = await query<{
    id: number;
    user_id: number;
    space_id: number;
    space_name: string;
    start_time: string;
    end_time: string;
  }>(
    `SELECT
       r.id,
       r.user_id,
       r.space_id,
       s.name AS space_name,
       r.start_time::text AS start_time,
       r.end_time::text AS end_time
     FROM reservations r
     JOIN coworking_spaces s ON s.id = r.space_id
     WHERE r.user_id = $1
     ORDER BY r.start_time ASC`,
    [id],
  );

  return NextResponse.json({ data: rows });
}

export async function POST(request: NextRequest) {
  const parsed = ReservationSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const { userId, spaceId, startTime, endTime } = parsed.data;
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    const spaceResult = await client.query<{ id: number }>(
      'SELECT id FROM coworking_spaces WHERE id = $1 FOR UPDATE',
      [spaceId],
    );

    if (!spaceResult.rowCount) {
      await client.query('ROLLBACK');
      return NextResponse.json({ error: 'Espacio no encontrado' }, { status: 404 });
    }

    const userResult = await client.query<{ id: number }>(
      'SELECT id FROM users WHERE id = $1',
      [userId],
    );

    if (!userResult.rowCount) {
      await client.query('ROLLBACK');
      return NextResponse.json({ error: 'Usuario no encontrado' }, { status: 404 });
    }

    const overlapResult = await client.query<{ id: number }>(
      `SELECT id
       FROM reservations
       WHERE space_id = $1
         AND start_time < $3
         AND end_time > $2
       LIMIT 1`,
      [spaceId, startTime, endTime],
    );

    if (overlapResult.rowCount) {
      await client.query('ROLLBACK');
      return NextResponse.json(
        { error: 'Ya existe una reserva que se solapa con ese tramo' },
        { status: 409 },
      );
    }

    const insertResult = await client.query<{
      id: number;
      start_time: string;
      end_time: string;
    }>(
      `INSERT INTO reservations (user_id, space_id, start_time, end_time)
       VALUES ($1, $2, $3, $4)
       RETURNING id, start_time, end_time`,
      [userId, spaceId, startTime, endTime],
    );

    await client.query('COMMIT');

    return NextResponse.json(
      { data: insertResult.rows[0] },
      { status: 201 },
    );
  } catch {
    await client.query('ROLLBACK');
    return NextResponse.json({ error: 'Error interno' }, { status: 500 });
  } finally {
    client.release();
  }
}