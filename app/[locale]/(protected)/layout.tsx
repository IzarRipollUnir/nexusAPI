import { redirect } from 'next/navigation';
import { auth0 } from '@/lib/auth0';
import { ProtectedNavbar } from '@/app/(protected)/_components/ProtectedNavbar';
import styles from '@/app/(protected)/layout.module.css';

export default async function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const session = await auth0.getSession();
  if (!session) redirect('/auth/login');
  const userName = session.user.name ?? session.user.email ?? undefined;

  return (
    <div className={styles.root}>
      <ProtectedNavbar userName={userName} isAuthenticated />
      <main className={styles.main}>{children}</main>
    </div>
  );
}
