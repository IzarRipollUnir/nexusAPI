import { auth0 } from '@/lib/auth0';
import { getOrCreateDbUser } from '@/lib/getDbUser';
import CoworkingHomeClient from './CoworkingHomeClient';
import styles from './page.module.css';

export const dynamic = 'force-dynamic';

export default async function CoworkingHomePage() {
  const session = await auth0.getSession();
  const userId = session ? await getOrCreateDbUser(session) : 1;

  return (
    <section className={styles.root}>
      <CoworkingHomeClient userId={userId} />
    </section>
  );
}
