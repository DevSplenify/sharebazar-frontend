"use client";

import AppLayout from '@components/Layout/AppLayout';
import BotsPage from '@components/Trading/Bots/BotsPage';

export default function BotsPageRoute() {
  return (
    <AppLayout>
      <div className="w-full h-full pb-4">
        <BotsPage />
      </div>
    </AppLayout>
  );
}   