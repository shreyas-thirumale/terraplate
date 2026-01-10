'use client';

import { Suspense } from 'react';
import StockTrackerPageContent from './page-content';
import Loader from '@/components/Loader';

export default function StockTrackerPage() {
  return (
    <Suspense fallback={<Loader className="py-12" />}>
      <StockTrackerPageContent />
    </Suspense>
  );
}

