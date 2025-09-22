import Image from 'next/image';
import Link from 'next/link';
import { getSession } from '@/lib/auth';
import { getConnectionsForUser } from '@/lib/data';
import { redirect } from 'next/navigation';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MessageCircle } from 'lucide-react';
import { DashboardHeader } from '@/components/dashboard-header';

export default async function ConnectionsPage() {
  const user = await getSession();
  if (!user) {
    redirect('/');
  }

  const connections = getConnectionsForUser(user.id);
  const alumni = connections.filter(c => c.role === 'Alumni');
  const students = connections.filter(c => c.role === 'Student');

  return (
    <>
      <DashboardHeader title="Connections" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-semibold mb-4">Alumni</h2>
            {alumni.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {alumni.map(conn => (
                  <ConnectionCard key={conn.id} connection={conn} />
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">You have no alumni connections yet.</p>
            )}
          </div>
          <div>
            <h2 className="text-2xl font-semibold mb-4">Students</h2>
            {students.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {students.map(conn => (
                  <ConnectionCard key={conn.id} connection={conn} />
                ))}
              </div>
             ) : (
              <p className="text-muted-foreground">You have no student connections yet.</p>
            )}
          </div>
        </div>
      </main>
    </>
  );
}

function ConnectionCard({ connection }: { connection: any }) {
  return (
    <Card>
      <CardHeader className="items-center">
        <Image
          src={connection.avatar}
          alt={connection.username}
          width={80}
          height={80}
          className="rounded-full border"
          data-ai-hint="person portrait"
        />
      </CardHeader>
      <CardContent className="text-center">
        <CardTitle>{connection.username}</CardTitle>
        <CardDescription>
          {connection.role === 'Alumni'
            ? `${connection.designation}`
            : `${connection.department}`}
        </CardDescription>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full">
          <Link href={`/dashboard/chat/${connection.id}`}>
            <MessageCircle className="mr-2 h-4 w-4" /> Chat Privately
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
