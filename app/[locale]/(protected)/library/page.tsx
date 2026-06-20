import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { getTranslations } from 'next-intl/server';
import { publications } from '@/lib/publications';
import styles from '@/app/(protected)/library/page.module.css';

export const dynamic = 'force-dynamic';

export default async function LibraryHomePage() {
  const [bestSellers, t] = await Promise.all([
    publications.getTop(),
    getTranslations('library'),
  ]);

  return (
    <section className={styles.root}>
      <header className={styles.header}>
        <div>
          <p className={styles.subtitle}>{t('bestsellers')}</p>
        </div>
      </header>

      <div className={styles.grid}>
        {bestSellers.map((book) => (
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
    </section>
  );
}
