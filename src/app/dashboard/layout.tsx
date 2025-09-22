import { DashboardNav } from '@/components/dashboard-nav';
import React from 'react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-muted/40 md:block">
        <DashboardNav />
      </div>
      <div className="flex flex-col">
        {children}
      </div>
    </div>
  );
}
