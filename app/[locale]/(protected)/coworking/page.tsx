import { auth0 } from '@/lib/auth0';
import { getOrCreateDbUser } from '@/lib/getDbUser';
import CoworkingHomeClient from '@/app/(protected)/coworking/CoworkingHomeClient';
import styles from '@/app/(protected)/coworking/page.module.css';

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
