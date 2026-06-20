import { NextRequest, NextResponse } from 'next/server';

import { query } from '@/lib/db';
import { ItemFiltersSchema } from '@/lib/schemas';

export async function GET(request: NextRequest) {
  const parsed = ItemFiltersSchema.safeParse({
    type: request.nextUrl.searchParams.get('type') ?? undefined,
    year: request.nextUrl.searchParams.get('year') ?? undefined,
    categoryId: request.nextUrl.searchParams.get('categoryId') ?? undefined,
    q: request.nextUrl.searchParams.get('q') ?? undefined,
    author: request.nextUrl.searchParams.get('author') ?? undefined,
    priceMax: request.nextUrl.searchParams.get('priceMax') ?? undefined,
    limit: request.nextUrl.searchParams.get('limit') ?? undefined,
  });

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const where: string[] = [];
  const params: unknown[] = [];

  const addWhere = (clause: string, value: unknown) => {
    params.push(value);
    where.push(clause.replace('?', `$${params.length}`));
  };

  if (parsed.data.type) addWhere('i.type = ?', parsed.data.type);
  if (parsed.data.year) addWhere('i.year = ?', parsed.data.year);
  if (parsed.data.categoryId) addWhere('i.category_id = ?', parsed.data.categoryId);
  if (parsed.data.q) addWhere('i.title ILIKE ?', `%${parsed.data.q}%`);
  if (parsed.data.author) addWhere('i.author ILIKE ?', `%${parsed.data.author}%`);
  if (parsed.data.priceMax) addWhere('i.price <= ?', parsed.data.priceMax);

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
     ${where.length ? `WHERE ${where.join(' AND ')}` : ''}
     ORDER BY i.id DESC
     LIMIT ${parsed.data.limit ?? 100}`,
    params,
  );

  return NextResponse.json({ data: rows });
}