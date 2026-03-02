'use client';

import { Suspense } from 'react';
import Header from '@/components/Header';

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
     {children}
    </>
  );
}
