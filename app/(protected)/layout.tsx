import { redirect } from 'next/navigation';
import { auth0 } from '@/lib/auth0';
import { ProtectedNavbar } from './_components/ProtectedNavbar';
import styles from './layout.module.css';

export default async function ProtectedLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const session = await auth0.getSession();

  if (!session) {
    redirect('/auth/login');
  }

  const userName = session.user.name ?? session.user.email ?? 'Usuario';

  return (
    <div className={styles.root}>
      <ProtectedNavbar userName={userName} />
      <main className={styles.main}>{children}</main>
    </div>
  );
}
