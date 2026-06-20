'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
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
  const t = useTranslations('library');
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
      if (filters.author) params.set('author', filters.author);
      if (filters.priceMax) params.set('priceMax', String(filters.priceMax));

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
        <p className={styles.sidebarCategory}>{t('category', { name: categoryName })}</p>

        <div className={styles.filters}>
          <label className={styles.field}>
            {t('filters.search')}
            <input
              className={styles.input}
              value={filters.q ?? ''}
              onChange={(e) => handleFilterChange('q', e.target.value)}
              placeholder={t('filters.searchPlaceholder')}
              type="text"
            />
          </label>

          <label className={styles.field}>
            {t('filters.year')}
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
            {t('filters.type')}
            <select
              className={styles.input}
              value={filters.type ?? ''}
              onChange={(e) =>
                handleFilterChange('type', (e.target.value as BookFilters['type']) || undefined)
              }
            >
              <option value="">{t('filters.all')}</option>
              <option value="book">{t('filters.book')}</option>
              <option value="magazine">{t('filters.magazine')}</option>
            </select>
          </label>

          <label className={styles.field}>
            {t('filters.author')}
            <input
              className={styles.input}
              value={filters.author ?? ''}
              onChange={(e) => handleFilterChange('author', e.target.value || undefined)}
              placeholder={t('filters.authorPlaceholder')}
              type="text"
            />
          </label>

          <label className={styles.field}>
            {t('filters.priceMax')}
            <input
              className={styles.input}
              value={filters.priceMax ?? ''}
              onChange={(e) =>
                handleFilterChange('priceMax', e.target.value ? Number(e.target.value) : undefined)
              }
              min="0"
              step="0.01"
              type="number"
            />
          </label>

          <button className={styles.applyButton} disabled={loading} onClick={applyFilters} type="button">
            {loading ? t('filters.applying') : t('filters.apply')}
          </button>
        </div>
      </aside>

      <div className={styles.content}>
        {books.length === 0 ? (
          <p className={styles.emptyState}>{t('empty')}</p>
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
