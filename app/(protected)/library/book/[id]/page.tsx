import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { publications } from '@/lib/publications';
import { AddToCartButton } from './AddToCartButton';
import styles from './BookDetailPage.module.css';

export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ id: string }> };

export default async function BookDetailPage({ params }: Props) {
  const { id } = await params;
  const book = await publications.getById(Number(id));
  if (!book) notFound();

  return (
    <section className={styles.root}>
      <Link className={styles.backLink} href="/library">Volver</Link>

      <div className={styles.grid}>
        <div className={styles.coverCard}>
          <div className={styles.coverWrap}>
            <Image
              alt={book.title}
              className={styles.coverImage}
              fill
              sizes="(max-width: 768px) 100vw, 340px"
              src={book.cover || '/placeholder-book.png'}
            />
          </div>
        </div>

        <div>
          <h1 className={styles.title}>{book.title}</h1>
          <p className={styles.author}>{book.author}</p>

          <div className={styles.badges}>
            {book.category && (
              <span className={`${styles.badge} ${styles.badgeCategory}`}>{book.category}</span>
            )}
            {book.year && (
              <span className={`${styles.badge} ${styles.badgeYear}`}>{book.year}</span>
            )}
          </div>

          <p className={styles.price}>
            {new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(book.price)}
          </p>

          <dl className={styles.details}>
            <dt className={styles.detailLabel}>ISBN</dt>
            <dd className={styles.detailValue}>{book.ISBN ?? 'No disponible'}</dd>
            <dt className={styles.detailLabel}>Año de publicación</dt>
            <dd className={styles.detailValue}>{book.year ?? 'No disponible'}</dd>
          </dl>

          <h2 className={styles.sectionTitle}>Descripción</h2>
          <p className={styles.description}>{book.description ?? 'Sin descripción disponible.'}</p>

          <div className={styles.actions}>
            <AddToCartButton />
          </div>
        </div>
      </div>
    </section>
  );
}
