'use client';

import { Suspense } from 'react';
import InvoiceDetail from '@/components/InvoiceDetail';

export default function InvoiceDetailPage() {
  return (
    <Suspense fallback={<div className="p-8">Loading...</div>}>
      <InvoiceDetail />
    </Suspense>
  );
}
