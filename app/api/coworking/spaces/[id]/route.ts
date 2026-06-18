import { NextResponse } from 'next/server';

import { query } from '@/lib/db';

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const { id: rawId } = await context.params;
  const spaceId = Number(rawId);

  if (!Number.isInteger(spaceId) || spaceId <= 0) {
    return NextResponse.json({ error: 'ID inválido' }, { status: 400 });
  }

  const spaces = await query<{
    id: number;
    name: string;
    floor: number;
    capacity: number;
    description: string | null;
  }>('SELECT id, name, floor, capacity, description FROM coworking_spaces WHERE id = $1', [spaceId]);

  if (!spaces.length) {
    return NextResponse.json({ error: 'Espacio no encontrado' }, { status: 404 });
  }

  const reservations = await query<{
    id: number;
    user_id: number;
    user_name: string;
    start_time: string;
    end_time: string;
  }>(
    `SELECT
       r.id,
       r.user_id,
       u.name AS user_name,
       r.start_time,
       r.end_time
     FROM reservations r
     JOIN users u ON u.id = r.user_id
     WHERE r.space_id = $1
     ORDER BY r.start_time ASC`,
    [spaceId],
  );

  return NextResponse.json({
    data: {
      ...spaces[0],
      reservations,
    },
  });
}