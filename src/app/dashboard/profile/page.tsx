import Image from 'next/image';
import { getSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { EditProfileForm } from './_components/edit-profile-form';
import { Briefcase, Building, GraduationCap, Mail, MapPin, Phone, User as UserIcon } from 'lucide-react';
import type { Alumni, Student, Administrator } from '@/lib/definitions';
import { DashboardHeader } from '@/components/dashboard-header';

export default async function ProfilePage() {
  const user = await getSession();

  if (!user) {
    redirect('/');
  }

  return (
    <>
      <DashboardHeader title="User Profile" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <Card>
          <CardHeader className="flex flex-col md:flex-row items-start md:items-center justify-between">
            <div className="flex items-center gap-4">
              <Image
                src={user.avatar}
                alt={user.username}
                width={100}
                height={100}
                className="rounded-full border"
                data-ai-hint="person portrait"
              />
              <div>
                <CardTitle className="text-3xl">{user.username}</CardTitle>
                <CardDescription className="text-md">{user.role}</CardDescription>
              </div>
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" className="mt-4 md:mt-0">Edit Profile</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Edit Your Profile</DialogTitle>
                  <DialogDescription>
                    Update your information below.
                  </DialogDescription>
                </DialogHeader>
                <EditProfileForm user={user} />
              </DialogContent>
            </Dialog>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 mt-4 md:grid-cols-2">
                <div className="flex items-center gap-3">
                    <UserIcon className="size-5 text-muted-foreground" />
                    <span>ID: {user.numericId}</span>
                </div>
                <div className="flex items-center gap-3">
                    <GraduationCap className="size-5 text-muted-foreground" />
                    <span>Graduated in { (user as (Alumni | Student)).passingYear }</span>
                </div>
              {user.role === 'Alumni' && <AlumniDetails user={user as Alumni} />}
              {user.role === 'Student' && <StudentDetails user={user as Student} />}
              {user.role === 'Administrator' && <AdminDetails user={user as Administrator} />}
            </div>
          </CardContent>
        </Card>
      </main>
    </>
  );
}

function AlumniDetails({ user }: { user: Alumni }) {
  return (
    <>
      <div className="flex items-center gap-3">
        <Phone className="size-5 text-muted-foreground" />
        <span>{user.phone}</span>
      </div>
      <div className="flex items-center gap-3">
        <Building className="size-5 text-muted-foreground" />
        <span>{user.currentCompany}</span>
      </div>
      <div className="flex items-center gap-3">
        <Briefcase className="size-5 text-muted-foreground" />
        <span>{user.designation}</span>
      </div>
      <div className="flex items-center gap-3">
        <MapPin className="size-5 text-muted-foreground" />
        <span>{user.currentCity}</span>
      </div>
      <div className="flex items-center gap-3">
        <UserIcon className="size-5 text-muted-foreground" />
        <span>{user.branch}</span>
      </div>
    </>
  );
}

function StudentDetails({ user }: { user: Student }) {
  return (
    <>
      <div className="flex items-center gap-3">
        <UserIcon className="size-5 text-muted-foreground" />
        <span>Roll No: {user.rollNo}</span>
      </div>
      <div className="flex items-center gap-3">
        <Building className="size-5 text-muted-foreground" />
        <span>{user.department}</span>
      </div>
    </>
  );
}

function AdminDetails({ user }: { user: Administrator }) {
    return (
      <>
        <div className="flex items-center gap-3">
          <UserIcon className="size-5 text-muted-foreground" />
          <span>Professor ID: {user.rollNo}</span>
        </div>
        <div className="flex items-center gap-3">
          <Building className="size-5 text-muted-foreground" />
          <span>Department: {user.department}</span>
        </div>
      </>
    );
  }
