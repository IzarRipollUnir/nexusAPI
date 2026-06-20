import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { getTranslations } from 'next-intl/server';
import { publications } from '@/lib/publications';
import { AddToCartButton } from '@/app/(protected)/library/book/[id]/AddToCartButton';
import styles from '@/app/(protected)/library/book/[id]/BookDetailPage.module.css';

export const revalidate = 86400;

export async function generateStaticParams() {
  try {
    const books = await publications.getTop();
    return books.map((b) => ({ id: String(b.id) }));
  } catch {
    return [];
  }
}

type Props = { params: Promise<{ id: string; locale: string }> };

export default async function BookDetailPage({ params }: Props) {
  const { id } = await params;
  const [book, t] = await Promise.all([
    publications.getById(Number(id)),
    getTranslations('library'),
  ]);
  if (!book) notFound();

  return (
    <section className={styles.root}>
      <Link className={styles.backLink} href="/library">{t('back')}</Link>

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
            <dt className={styles.detailLabel}>{t('isbn')}</dt>
            <dd className={styles.detailValue}>{book.ISBN ?? t('na')}</dd>
            <dt className={styles.detailLabel}>{t('publicationYear')}</dt>
            <dd className={styles.detailValue}>{book.year ?? t('na')}</dd>
          </dl>

          <h2 className={styles.sectionTitle}>{t('description')}</h2>
          <p className={styles.description}>{book.description ?? t('noDescription')}</p>

          <div className={styles.actions}>
            <AddToCartButton />
          </div>
        </div>
      </div>
    </section>
  );
}
