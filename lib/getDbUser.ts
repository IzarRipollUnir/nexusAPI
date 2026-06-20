import { query } from './db';
import type { SessionData } from '@auth0/nextjs-auth0/types';

export async function getOrCreateDbUser(session: SessionData): Promise<number> {
  const email = session.user.email ?? '';
  const name = session.user.name ?? email.split('@')[0] ?? 'Usuario';

  const rows = await query<{ id: number }>(
    `INSERT INTO users (name, email)
     VALUES ($1, $2)
     ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name
     RETURNING id`,
    [name, email],
  );

  return rows[0].id;
}
