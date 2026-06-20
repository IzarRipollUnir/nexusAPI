import { query } from './db';
import type { Book, Category } from '@/types';

type PublicationRow = {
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
};

const PUBLICATION_SELECT = `
  SELECT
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
`;

function mapToBook(row: PublicationRow): Book {
  return {
    id: row.id,
    title: row.title,
    author: row.authors?.[0] ?? '',
    cover: row.cover ?? '',
    price: parseFloat(row.price),
    year: row.year ?? undefined,
    category: row.category_name ?? undefined,
    ISBN: row.isbn ?? undefined,
    description: row.description ?? undefined,
  };
}

export const publications = {
  getTop: async (days = 30): Promise<Book[]> => {
    const safeDays = Number.isFinite(days) && days > 0 ? days : 30;
    const rows = await query<PublicationRow & { sold: number }>(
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
         ARRAY[i.author] AS authors,
         COALESCE(SUM(pi.quantity) FILTER (
           WHERE p.created_at >= NOW() - ($1 || ' days')::interval
         ), 0)::int AS sold
       FROM items i
       LEFT JOIN categories c ON c.id = i.category_id
       LEFT JOIN purchase_items pi ON pi.item_id = i.id
       LEFT JOIN purchases p ON p.id = pi.purchase_id
       GROUP BY i.id, c.name
       ORDER BY sold DESC, i.title ASC
       LIMIT 10`,
      [safeDays],
    );
    return rows.map(mapToBook);
  },

  getById: async (id: number): Promise<Book | null> => {
    const rows = await query<PublicationRow>(
      `${PUBLICATION_SELECT} WHERE i.id = $1`,
      [id],
    );
    return rows[0] ? mapToBook(rows[0]) : null;
  },

  getByCategory: async (categoryId: string): Promise<Book[]> => {
    const rows = await query<PublicationRow>(
      `${PUBLICATION_SELECT} WHERE i.category_id = $1 ORDER BY i.title ASC`,
      [categoryId],
    );
    return rows.map(mapToBook);
  },

  getCategories: async (): Promise<Category[]> => {
    return query<Category>('SELECT id, name FROM categories ORDER BY name ASC');
  },

  getHistoric: async (userId: number): Promise<Book[]> => {
    const rows = await query<PublicationRow>(
      `SELECT DISTINCT ON (i.id)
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
       FROM purchase_items pi
       JOIN purchases p ON p.id = pi.purchase_id
       JOIN items i ON i.id = pi.item_id
       LEFT JOIN categories c ON c.id = i.category_id
       WHERE p.user_id = $1
       ORDER BY i.id`,
      [userId],
    );
    return rows.map(mapToBook);
  },
};
