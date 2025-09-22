import 'server-only';
import { cookies } from 'next/headers';
import { users } from './data';
import type { User } from './definitions';

export async function getSession() {
  const sessionCookie = cookies().get('session')?.value;
  if (!sessionCookie) return null;

  const user = users.find(u => u.id === sessionCookie);
  return user || null;
}

export async function deleteSession() {
  cookies().delete('session');
}
