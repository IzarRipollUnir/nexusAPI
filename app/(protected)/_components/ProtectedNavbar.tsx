'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './ProtectedNavbar.module.css';

type ProtectedNavbarProps = {
  userName?: string;
  isAuthenticated?: boolean;
};

export function ProtectedNavbar({ userName, isAuthenticated = true }: ProtectedNavbarProps) {
  const router = useRouter();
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
              Librería
            </button>
            <button className={styles.navButton} onClick={() => router.push('/coworking')} type="button">
              Co-working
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

          {isAuthenticated ? (
            <>
              <span className={styles.userName}>{userName}</span>
              <button aria-label="logout" className={styles.logoutButton} onClick={() => setLogoutModalOpen(true)} type="button">
                Salir
              </button>
            </>
          ) : (
            <a className={styles.logoutButton} href="/auth/login">
              Iniciar sesión
            </a>
          )}
        </div>
      </header>

      {logoutModalOpen ? (
        <div className={styles.modalOverlay}>
          <div className={styles.modalCard}>
            <h2 className={styles.modalTitle}>Cerrar sesión</h2>
            <p className={styles.modalText}>¿Estás seguro de que deseas cerrar sesión?</p>

            <div className={styles.modalActions}>
              <button className={styles.modalCancel} onClick={() => setLogoutModalOpen(false)} type="button">
                Cancelar
              </button>
              <a className={styles.modalConfirm} href="/auth/logout">
                Cerrar sesión
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
