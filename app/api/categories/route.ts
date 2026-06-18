import { NextResponse } from 'next/server';

import { query } from '@/lib/db';

export async function GET() {
  const rows = await query<{
    id: number;
    name: string;
  }>('SELECT id, name FROM categories ORDER BY name ASC');

  const tree = rows.map((category) => ({
    ...category,
    children: [] as Array<{ id: number; name: string; children: [] }>,
  }));

  return NextResponse.json({ data: tree });
}