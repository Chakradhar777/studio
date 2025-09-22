import { getSession } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function GET() {
  const user = await getSession();
  
  if (user) {
    // remove password before sending to client
    const { password, ...userWithoutPassword } = user;
    return NextResponse.json({ user: userWithoutPassword });
  }

  return NextResponse.json({ user: null }, { status: 401 });
}
