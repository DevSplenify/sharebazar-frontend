"use client";

import AppLayout from '@components/Layout/AppLayout';
import SectorsHome from '@components/DashBoard/Sectors/Home';
import SectorDetails from '@components/DashBoard/Sectors/SectorDetails';
import { useSearchParams } from 'next/navigation';

function SectorsPage() {
  const searchParams = useSearchParams();
  const sectorId = searchParams.get('id');

  return (
    <AppLayout>
      <div className="w-full h-full">
        {sectorId ? <SectorDetails /> : <SectorsHome />}
      </div>
    </AppLayout>
  )
}

export default SectorsPage