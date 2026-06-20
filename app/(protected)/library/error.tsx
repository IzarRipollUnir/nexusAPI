'use client';

import styles from './error.module.css';

export default function LibraryError({ reset }: Readonly<{ error: Error; reset: () => void }>) {
  return (
    <section className={styles.root}>
      <h1 className={styles.title}>No se pudo cargar la librería</h1>
      <p className={styles.text}>
        Comprueba que la base de datos está disponible y vuelve a intentarlo.
      </p>
      <button className={styles.button} onClick={reset} type="button">
        Reintentar
      </button>
    </section>
  );
}
