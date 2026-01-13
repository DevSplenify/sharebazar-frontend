import React from 'react'
import AppLayout from '@components/Layout/AppLayout'
import ViewStockDetailsHome from '@components/DashBoard/ViewStockDetails/Home'

function ViewStockDetails() {
  return (
    <AppLayout>
      <div className="w-full h-full pb-4">
        <ViewStockDetailsHome />
      </div>
    </AppLayout>
  )
}

export default ViewStockDetails