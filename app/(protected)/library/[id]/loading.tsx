import styles from './loading.module.css';

export default function LibraryCategoryLoading() {
  return (
    <div className={styles.root}>
      <div className={styles.sidebar} />
      <div className={styles.grid}>
        {Array.from({ length: 6 }).map((_, i) => (
          <div className={styles.card} key={i} />
        ))}
      </div>
    </div>
  );
}
