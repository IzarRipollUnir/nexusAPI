import { NextResponse } from 'next/server';

import { query } from '@/lib/db';

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const { id: rawId } = await context.params;
  const id = Number(rawId);

  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ error: 'ID inválido' }, { status: 400 });
  }

  const rows = await query<{
    id: number;
    title: string;
    type: 'book' | 'magazine';
    category_id: number | null;
    category_name: string | null;
    year: number | null;
    description: string | null;
    price: string;
    cover: string | null;
    isbn: string | null;
    authors: string[];
  }>(
    `SELECT
       i.id,
       i.title,
       i.type,
       i.category_id,
       c.name AS category_name,
       i.year,
       i.description,
       i.price::text AS price,
       i.cover,
       i.isbn,
       ARRAY[i.author] AS authors
     FROM items i
     LEFT JOIN categories c ON c.id = i.category_id
     WHERE i.id = $1`,
    [id],
  );

  if (!rows.length) {
    return NextResponse.json({ error: 'Recurso no encontrado' }, { status: 404 });
  }

  return NextResponse.json({ data: rows[0] });
}