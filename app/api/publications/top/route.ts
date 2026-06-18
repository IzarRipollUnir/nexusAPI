import { NextRequest, NextResponse } from 'next/server';

import { query } from '@/lib/db';

export async function GET(request: NextRequest) {
  const days = Number(request.nextUrl.searchParams.get('days') ?? 30);
  const safeDays = Number.isFinite(days) && days > 0 ? days : 30;

  const rows = await query<{
    id: number;
    title: string;
    type: 'book' | 'magazine';
    price: string;
    cover: string | null;
    sold: number;
  }>(
    `SELECT
       i.id,
       i.title,
       i.type,
       i.price::text AS price,
       i.cover,
       SUM(pi.quantity)::int AS sold
     FROM purchase_items pi
     JOIN purchases p ON p.id = pi.purchase_id
     JOIN items i ON i.id = pi.item_id
     WHERE p.created_at >= NOW() - ($1 || ' days')::interval
     GROUP BY i.id
     ORDER BY sold DESC, i.title ASC
     LIMIT 10`,
    [safeDays],
  );

  return NextResponse.json({ data: rows });
}