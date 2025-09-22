"use client";

import { Card, CardContent } from '@/components/ui/card';
import { LoginForm } from '@/components/login-form';
import { Logo } from '@/components/logo';

export default function WelcomePage() {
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

      <Card className="w-full max-w-md">
        <CardContent className="p-6">
          <LoginForm />
        </CardContent>
      </Card>
      
      <footer className="mt-8 text-sm text-muted-foreground">
        © 2024 Alluminae Connect. All rights reserved.
      </footer>
    </main>
  );
}
