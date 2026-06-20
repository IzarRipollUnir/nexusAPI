'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Book, BookFilters } from '@/types';
import styles from './LibraryCategoriesClient.module.css';

type Props = {
  categoryName: string;
  categoryId: string;
  initialBooks: Book[];
};

type ApiBook = {
  id: number;
  title: string;
  authors: string[];
  cover: string | null;
  price: string;
  year: number | null;
  category_name: string | null;
  isbn: string | null;
  description: string | null;
};

function mapApiBook(row: ApiBook): Book {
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

export function LibraryCategoriesClient({ categoryName, categoryId, initialBooks }: Props) {
  const [books, setBooks] = useState<Book[]>(initialBooks);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState<BookFilters>({ categoryId });

  const handleFilterChange = <K extends keyof BookFilters>(key: K, value: BookFilters[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const applyFilters = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.set('categoryId', filters.categoryId ?? categoryId);
      if (filters.q) params.set('q', filters.q);
      if (filters.year) params.set('year', String(filters.year));
      if (filters.type) params.set('type', filters.type);

      const response = await fetch(`/api/publications?${params.toString()}`, { cache: 'no-store' });
      if (!response.ok) throw new Error('No se pudieron aplicar los filtros');

      const json: { data: ApiBook[] } = await response.json();
      setBooks(json.data.map(mapApiBook));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className={styles.layout}>
      <aside className={styles.sidebar}>
        <p className={styles.sidebarCategory}>Categoría: {categoryName}</p>

        <div className={styles.filters}>
          <label className={styles.field}>
            Búsqueda
            <input
              className={styles.input}
              value={filters.q ?? ''}
              onChange={(e) => handleFilterChange('q', e.target.value)}
              placeholder="Título del libro..."
              type="text"
            />
          </label>

          <label className={styles.field}>
            Año
            <input
              className={styles.input}
              value={filters.year ?? ''}
              onChange={(e) =>
                handleFilterChange('year', e.target.value ? Number(e.target.value) : undefined)
              }
              type="number"
            />
          </label>

          <label className={styles.field}>
            Tipo
            <select
              className={styles.input}
              value={filters.type ?? ''}
              onChange={(e) =>
                handleFilterChange('type', (e.target.value as BookFilters['type']) || undefined)
              }
            >
              <option value="">Todos</option>
              <option value="book">Libro</option>
              <option value="magazine">Revista</option>
            </select>
          </label>

          <button className={styles.applyButton} disabled={loading} onClick={applyFilters} type="button">
            {loading ? 'Aplicando...' : 'Aplicar filtros'}
          </button>
        </div>
      </aside>

      <div className={styles.content}>
        {books.length === 0 ? (
          <p className={styles.emptyState}>No hay libros para mostrar con estos filtros.</p>
        ) : (
          <div className={styles.grid}>
            {books.map((book) => (
              <article className={styles.card} key={book.id}>
                <Link className={styles.cardLink} href={`/library/book/${book.id}`}>
                  <div className={styles.coverWrap}>
                    <Image
                      alt={book.title}
                      className={styles.coverImage}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                      src={book.cover || '/placeholder-book.png'}
                    />
                  </div>
                  <div className={styles.cardContent}>
                    <h2 className={styles.cardTitle}>{book.title}</h2>
                    <p className={styles.cardAuthor}>{book.author}</p>
                    <p className={styles.cardPrice}>
                      {new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(book.price)}
                    </p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
