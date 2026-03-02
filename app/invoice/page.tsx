'use client';

import { Suspense } from 'react';
import InvoicePreview from '@/components/InvoicePreview';

export default function InvoicePage() {
  return (
    <Suspense fallback={<div className="p-8">Loading...</div>}>
      <InvoicePreview />
    </Suspense>
  );
}
