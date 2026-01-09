import React from 'react'
import AppLayout from '@components/Layout/AppLayout'
import BazarResearchHome from '@components/Bazar-Research/Home'
function BazarResearchPage() {
  return (
    <AppLayout>
      <div className="w-full h-full">
        <BazarResearchHome />
      </div>
    </AppLayout>
  )
}

export default BazarResearchPage