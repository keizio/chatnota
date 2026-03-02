'use client';

import { Suspense } from 'react';
import ReviewScreen from '@/components/ReviewScreen';

export default function ReviewPage() {
  return (
    <Suspense fallback={<div className="p-8">Loading...</div>}>
      <ReviewScreen />
    </Suspense>
  );
}
