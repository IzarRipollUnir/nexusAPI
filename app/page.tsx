import { auth0 } from '@/lib/auth0';
import { HomeClient } from './_components/HomeClient';
import { ProtectedNavbar } from './(protected)/_components/ProtectedNavbar';
import styles from './page.module.css';

export default async function Home() {
  const session = await auth0.getSession();
  const isAuthenticated = Boolean(session);
  const userName = session?.user.name ?? session?.user.email ?? 'Usuario';

  return (
    <div className={styles.root}>
      <ProtectedNavbar userName={userName} isAuthenticated={isAuthenticated} />
      <main className={styles.main}>
        <HomeClient isAuthenticated={isAuthenticated} />
      </main>
    </div>
  );
}
