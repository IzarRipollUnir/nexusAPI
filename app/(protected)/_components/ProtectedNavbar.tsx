'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter, usePathname, Link } from '@/i18n/navigation';
import { useLocale } from 'next-intl';
import styles from './ProtectedNavbar.module.css';

type ProtectedNavbarProps = {
  userName?: string;
  isAuthenticated?: boolean;
};

const LOCALES = ['es', 'en', 'fr', 'it', 'de'] as const;

export function ProtectedNavbar({ userName, isAuthenticated = true }: ProtectedNavbarProps) {
  const t = useTranslations('nav');
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);

  return (
    <>
      <header className={styles.root}>
        <div className={styles.container}>
          <button className={styles.brandButton} onClick={() => router.push('/')} type="button">
            NEXUS
          </button>

          <div className={styles.desktopNav}>
            <button className={styles.navButton} onClick={() => router.push('/library')} type="button">
              {t('library')}
            </button>
            <button className={styles.navButton} onClick={() => router.push('/coworking')} type="button">
              {t('coworking')}
            </button>
          </div>

          <div className={styles.mobileNav}>
            <button aria-label="library" className={styles.iconButton} onClick={() => router.push('/library')} type="button">
              📚
            </button>
            <button aria-label="coworking" className={styles.iconButton} onClick={() => router.push('/coworking')} type="button">
              💼
            </button>
          </div>

          <div className={styles.localeSwitcher}>
            {LOCALES.map((loc) => (
              <button
                key={loc}
                className={`${styles.localeButton} ${locale === loc ? styles.localeActive : ''}`}
                onClick={() => router.replace(pathname, { locale: loc })}
                type="button"
              >
                {loc.toUpperCase()}
              </button>
            ))}
          </div>

          {isAuthenticated ? (
            <>
              <span className={styles.userName}>{userName}</span>
              <button aria-label="logout" className={styles.logoutButton} onClick={() => setLogoutModalOpen(true)} type="button">
                {t('logout')}
              </button>
            </>
          ) : (
            <a className={styles.logoutButton} href="/auth/login">
              {t('login')}
            </a>
          )}
        </div>
      </header>

      {logoutModalOpen ? (
        <div className={styles.modalOverlay}>
          <div className={styles.modalCard}>
            <h2 className={styles.modalTitle}>{t('logoutModal.title')}</h2>
            <p className={styles.modalText}>{t('logoutModal.message')}</p>

            <div className={styles.modalActions}>
              <button className={styles.modalCancel} onClick={() => setLogoutModalOpen(false)} type="button">
                {t('logoutModal.cancel')}
              </button>
              <a className={styles.modalConfirm} href="/auth/logout">
                {t('logoutModal.confirm')}
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
