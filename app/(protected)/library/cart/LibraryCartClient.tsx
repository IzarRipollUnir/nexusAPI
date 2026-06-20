'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/navigation';
import type { Book } from '@/types';
import styles from './LibraryCartClient.module.css';

const DEMO_BOOKS: Book[] = [
  {
    id: 1,
    title: 'Aprendiendo React',
    category: 'Tecnología',
    year: 2022,
    description: '',
    ISBN: '978-0000000001',
    author: 'Juan Pérez',
    cover: '',
    price: 29.99,
  },
  {
    id: 2,
    title: 'TypeScript Avanzado',
    category: 'Tecnología',
    year: 2023,
    description: '',
    ISBN: '978-0000000002',
    author: 'María García',
    cover: '',
    price: 39.95,
  },
];

type Props = { userId: number };

export function LibraryCartClient({ userId }: Props) {
  const t = useTranslations('cart');
  const router = useRouter();
  const [books, setBooks] = useState<Book[]>(DEMO_BOOKS);
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const totalPrice = useMemo(
    () => books.reduce((sum, book) => sum + (book.price ?? 0), 0),
    [books],
  );

  const handleRemove = (bookId: number) => {
    setBooks((prev) => prev.filter((b) => b.id !== bookId));
  };

  const handlePurchase = async () => {
    setSubmitting(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      if (books.length === 0) {
        setErrorMessage(t('emptyError'));
        return;
      }

      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          items: books.map((b) => ({ itemId: b.id, quantity: 1 })),
        }),
      });

      if (!response.ok) throw new Error('Error en la compra');

      setBooks([]);
      setSuccessMessage(t('success'));
    } catch {
      setErrorMessage(t('error'));
    } finally {
      setSubmitting(false);
    }
  };

  if (books.length === 0 && !successMessage) {
    return (
      <section className={styles.root}>
        <button className={styles.backButton} onClick={() => router.back()} type="button">{t('back')}</button>
        <h2 className={styles.emptyTitle}>{t('empty')}</h2>
      </section>
    );
  }

  return (
    <section className={styles.root}>
      <button className={styles.backButton} onClick={() => router.back()} type="button">{t('back')}</button>
      <h1 className={styles.title}>{t('title')}</h1>
      <p className={styles.user}>{t('user', { id: userId })}</p>
      <hr className={styles.divider} />

      {errorMessage ? <div className={styles.messageError}>{errorMessage}</div> : null}
      {successMessage ? <div className={styles.messageSuccess}>{successMessage}</div> : null}

      {books.map((book) => (
        <article className={styles.itemCard} key={book.id}>
          {book.cover ? (
            <div className={styles.coverWrap}>
              <Image alt={book.title} fill className={styles.coverImage} src={book.cover} />
            </div>
          ) : (
            <div className={styles.coverPlaceholder}>📚</div>
          )}
          <div className={styles.itemContent}>
            <h2 className={styles.itemTitle}>{book.title}</h2>
            <p className={styles.itemAuthor}>{book.author}</p>
            <p className={styles.itemPrice}>€{book.price?.toFixed(2) ?? '0.00'}</p>
            <button className={styles.removeButton} onClick={() => handleRemove(book.id)} type="button">
              {t('remove')}
            </button>
          </div>
        </article>
      ))}

      <hr className={styles.divider} />
      <p className={styles.total}>{t('total', { amount: totalPrice.toFixed(2) })}</p>
      <button className={styles.purchaseButton} disabled={submitting} onClick={handlePurchase} type="button">
        {submitting ? t('buying') : t('buy')}
      </button>
    </section>
  );
}
