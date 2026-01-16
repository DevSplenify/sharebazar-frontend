"use client";

import { Suspense } from 'react';
import AppLayout from '@components/Layout/AppLayout';
import SectorsHome from '@components/DashBoard/Sectors/Home';
import SectorDetails from '@components/DashBoard/Sectors/SectorDetails';
import { useSearchParams } from 'next/navigation';

function SectorsPageContent() {
  const searchParams = useSearchParams();
  const sectorId = searchParams.get('id');

  return (
    <div className="w-full h-full">
      {sectorId ? <SectorDetails /> : <SectorsHome />}
    </div>
  );
}

function SectorsPage() {
  return (
    <AppLayout>
      <Suspense fallback={<div className="w-full h-full" />}>
        <SectorsPageContent />
      </Suspense>
    </AppLayout>
  )
}

export default SectorsPage