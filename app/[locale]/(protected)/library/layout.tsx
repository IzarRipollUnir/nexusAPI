import { LibraryHeader } from '@/app/(protected)/library/_components/LibraryHeader';
import styles from '@/app/(protected)/library/layout.module.css';

export default function LibraryLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <section className={styles.root}>
      <LibraryHeader />
      {children}
    </section>
  );
}
