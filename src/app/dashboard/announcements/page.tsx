import { getSession } from '@/lib/auth';
import { announcements } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { CreateAnnouncementForm } from './_components/create-announcement-form';
import { DashboardHeader } from '@/components/dashboard-header';

export default async function AnnouncementsPage() {
  const user = await getSession();

  return (
    <>
      <DashboardHeader title="Announcements" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex items-center">
          <h2 className="font-semibold text-2xl">Network Events & Postings</h2>
          {user?.role === 'Administrator' && (
            <Dialog>
              <DialogTrigger asChild>
                <Button className="ml-auto" size="sm">
                  <PlusCircle className="h-4 w-4 mr-2" />
                  Create Announcement
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create a New Announcement</DialogTitle>
                  <DialogDescription>
                    Fill out the form below to post a new announcement for the community.
                  </DialogDescription>
                </DialogHeader>
                <CreateAnnouncementForm />
              </DialogContent>
            </Dialog>
          )}
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {announcements.map((announcement) => (
            <Card key={announcement.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle>{announcement.title}</CardTitle>
                  <Badge variant={announcement.type === 'Event' ? 'default' : announcement.type === 'Internship' ? 'secondary' : 'outline'}>
                    {announcement.type}
                  </Badge>
                </div>
                <CardDescription>
                  By {announcement.author} on {new Date(announcement.date).toLocaleDateString()}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{announcement.content}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </>
  );
}
