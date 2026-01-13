import React from 'react'
import AppLayout from '@components/Layout/AppLayout'    
import TradingViewHome from '@components/Trading/Trading-View/Home'
function TradingView() {
  return (
    <AppLayout>
      <div className="w-full h-full pb-4">
            <TradingViewHome />
      </div>
    </AppLayout>
  )
}

export default TradingView