import React, { Suspense } from 'react';
import AppLayout from '../../components/AppLayout';
import MemoryDetailContent from './components/MemoryDetailContent';

export default function MemoryDetailViewPage() {
  return (
    <AppLayout activeNav="/memory-detail-view">
      <Suspense fallback={<div className="flex items-center justify-center py-20 text-muted-foreground text-sm">Loading memory...</div>}>
        <MemoryDetailContent />
      </Suspense>
    </AppLayout>
  );
}