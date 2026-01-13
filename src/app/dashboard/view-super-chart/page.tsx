import React from 'react'
import AppLayout from '@components/Layout/AppLayout';
import SuperChartView from '@components/DashBoard/ViewStockDetails/Tabs/StockDetailsContent/SuperChartView';
function page() {
  return (
    <AppLayout>
      <div className="w-full h-full pb-4">
        <SuperChartView />
      </div>
    </AppLayout>
  )
}

export default page;