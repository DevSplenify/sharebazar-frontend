import React from 'react'
import AppLayout from '@components/Layout/AppLayout'
import TradingViewHome from '@components/Trading/Trading-View/Home'
import Footer from '@components/Footer/page'

function TradingView() {
  return (
    <AppLayout>
      <div className="flex flex-col w-full">
        <div className="w-full pb-4">
          <TradingViewHome />
        </div>
        <Footer />
      </div>
    </AppLayout>
  )
}

export default TradingView