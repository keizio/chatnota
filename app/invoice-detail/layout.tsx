'use client';

import { Suspense } from 'react';
import Header from '@/components/Header';

export default function InvoiceDetailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white">
      <Suspense fallback={<header className="w-full bg-white border-b border-border sticky top-0 z-50 p-4"><div className="animate-pulse">Loading...</div></header>}>
        <Header />
      </Suspense>
      {children}
    </div>
  );
}
