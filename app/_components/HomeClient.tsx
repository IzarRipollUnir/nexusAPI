'use client';

import { useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/navigation';
import styles from './HomeClient.module.css';

type HomeClientProps = {
  isAuthenticated: boolean;
};

export function HomeClient({ isAuthenticated }: HomeClientProps) {
  const t = useTranslations('home');
  const router = useRouter();

  const services = [
    {
      key: 'library' as const,
      icon: '📚',
      link: '/library',
      accentClass: styles.serviceActionLibrary,
    },
    {
      key: 'coworking' as const,
      icon: '💼',
      link: '/coworking',
      accentClass: styles.serviceActionCoworking,
    },
    {
      key: 'cafeteria' as const,
      icon: '☕',
      link: '#',
      accentClass: styles.serviceActionCafeteria,
      disabled: true,
    },
    {
      key: 'events' as const,
      icon: '🎫',
      link: '#',
      accentClass: styles.serviceActionEvent,
      disabled: true,
    },
  ];

  return (
    <section className={styles.root}>
      <div className={styles.hero}>
        <h1 className={styles.heroTitle}>{t('title')}</h1>
        <p className={styles.heroSubtitle}>{t('subtitle')}</p>
        {!isAuthenticated ? (
          <a href="/auth/login" className={styles.heroButton}>
            {t('loginButton')}
          </a>
        ) : null}
      </div>

      <h2 className={styles.servicesTitle}>{t('services')}</h2>

      <div className={styles.servicesGrid}>
        {services.map((service) => (
          <article
            className={`${styles.serviceCard} ${service.disabled ? styles.serviceDisabled : ''}`}
            key={service.key}
          >
            <div className={`${styles.serviceIconWrap} ${service.accentClass}`}>
              <span>{service.icon}</span>
            </div>

            <h3 className={styles.serviceTitle}>{t(`${service.key}.title`)}</h3>
            <p className={styles.serviceDescription}>{t(`${service.key}.description`)}</p>

            {!service.disabled && isAuthenticated ? (
              <button
                onClick={() => router.push(service.link as '/')}
                className={`${styles.serviceAction} ${service.accentClass}`}
                type="button"
              >
                {t('access')}
              </button>
            ) : (
              <span className={styles.servicePlaceholder}>{t('unavailable')}</span>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
