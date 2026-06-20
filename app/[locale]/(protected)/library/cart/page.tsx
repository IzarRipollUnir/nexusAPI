import { auth0 } from '@/lib/auth0';
import { getOrCreateDbUser } from '@/lib/getDbUser';
import { LibraryCartClient } from '@/app/(protected)/library/cart/LibraryCartClient';

export const dynamic = 'force-dynamic';

export default async function LibraryCartPage() {
  const session = await auth0.getSession();
  const userId = session ? await getOrCreateDbUser(session) : 1;
  return <LibraryCartClient userId={userId} />;
}
