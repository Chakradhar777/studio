"use client";

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LoginForm } from '@/components/login-form';
import { Logo } from '@/components/logo';

type UserType = 'Alumni' | 'Administrator' | 'Student';

export default function WelcomePage() {
  const [userType, setUserType] = useState<UserType>('Alumni');

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-secondary p-4">
      <div className="flex flex-col items-center text-center mb-8">
        <Logo />
        <h1 className="text-4xl md:text-5xl font-bold mt-4 font-headline">
          Welcome to Alluminae Connect
        </h1>
        <p className="mt-2 text-lg text-muted-foreground max-w-2xl">
          The central hub for our institution's community. Reconnect, engage, and grow with fellow members.
        </p>
      </div>

      <Tabs defaultValue="Alumni" className="w-full max-w-md" onValueChange={(value) => setUserType(value as UserType)}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="Alumni">Illuminae</TabsTrigger>
          <TabsTrigger value="Administrator">Admin</TabsTrigger>
          <TabsTrigger value="Student">Student</TabsTrigger>
        </TabsList>
        <TabsContent value="Alumni">
          <Card>
            <CardContent className="p-6">
              <LoginForm userType="Alumni" />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="Administrator">
          <Card>
            <CardContent className="p-6">
              <LoginForm userType="Administrator" />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="Student">
          <Card>
            <CardContent className="p-6">
              <LoginForm userType="Student" />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      <footer className="mt-8 text-sm text-muted-foreground">
        © {new Date().getFullYear()} Alluminae Connect. All rights reserved.
      </footer>
    </main>
  );
}
