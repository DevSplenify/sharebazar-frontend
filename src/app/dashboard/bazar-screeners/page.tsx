import React from 'react'
import AppLayout from '@components/Layout/AppLayout'
import BazarScreenersHome from '@components/DashBoard/BazarScreeners/Home'
function BazarScreenersPage() {
  return (
    <AppLayout>
      <div className="w-full h-full pb-4">
        <BazarScreenersHome />
      </div>
    </AppLayout>
  )
}

export default BazarScreenersPage