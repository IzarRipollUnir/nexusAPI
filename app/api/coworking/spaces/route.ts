import { NextResponse } from 'next/server';

import { query } from '@/lib/db';

export async function GET() {
  const rows = await query<{
    id: number;
    name: string;
    floor: number;
    capacity: number;
    description: string | null;
    is_occupied: boolean;
    occupied_by: string | null;
    occupied_start_time: string | null;
    occupied_end_time: string | null;
    next_start_time: string | null;
  }>(
    `SELECT
       s.id,
       s.name,
       s.floor,
       s.capacity,
       s.description,
       active.user_name IS NOT NULL AS is_occupied,
       active.user_name AS occupied_by,
       active.start_time AS occupied_start_time,
       active.end_time AS occupied_end_time,
       next_reservation.start_time AS next_start_time
     FROM coworking_spaces s
     LEFT JOIN LATERAL (
       SELECT r.start_time, r.end_time, u.name AS user_name
       FROM reservations r
       JOIN users u ON u.id = r.user_id
       WHERE r.space_id = s.id
         AND NOW() BETWEEN r.start_time AND r.end_time
       ORDER BY r.start_time DESC
       LIMIT 1
     ) active ON true
     LEFT JOIN LATERAL (
       SELECT r.start_time
       FROM reservations r
       WHERE r.space_id = s.id
         AND r.start_time > NOW()
       ORDER BY r.start_time ASC
       LIMIT 1
     ) next_reservation ON true
     ORDER BY s.id ASC`
  );

  return NextResponse.json({ data: rows });
}