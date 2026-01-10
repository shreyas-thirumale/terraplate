'use client';

import { Suspense } from 'react';
import StockTrackerPage from './page-content';
import Loader from '@/components/Loader';

export default function StockTrackerPageWrapper() {
  return (
    <Suspense fallback={<Loader className="py-12" />}>
      <StockTrackerPage />
    </Suspense>
  );
}

