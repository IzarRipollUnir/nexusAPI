'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import styles from './AddToCartButton.module.css';

export function AddToCartButton() {
  const t = useTranslations('library');
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    if (!addedToCart) return;
    const timer = setTimeout(() => setAddedToCart(false), 3000);
    return () => clearTimeout(timer);
  }, [addedToCart]);

  return (
    <div className={styles.root}>
      {addedToCart ? <p className={styles.success}>{t('addedToCart')}</p> : null}
      <button className={styles.button} onClick={() => setAddedToCart(true)} type="button">
        {t('addToCart')}
      </button>
    </div>
  );
}
