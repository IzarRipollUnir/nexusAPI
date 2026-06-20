import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { getTranslations } from 'next-intl/server';
import { auth0 } from '@/lib/auth0';
import { getOrCreateDbUser } from '@/lib/getDbUser';
import { publications } from '@/lib/publications';
import styles from '@/app/(protected)/library/historic/page.module.css';

export const dynamic = 'force-dynamic';

export default async function LibraryHistoricPage() {
  const session = await auth0.getSession();
  const userId = session ? await getOrCreateDbUser(session) : 1;
  const [books, t] = await Promise.all([
    publications.getHistoric(userId),
    getTranslations('historic'),
  ]);

  return (
    <section className={styles.root}>
      <h1 className={styles.title}>{t('title')}</h1>
      <p className={styles.subtitle}>{t('subtitle')}</p>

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
                </div>
              </Link>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
