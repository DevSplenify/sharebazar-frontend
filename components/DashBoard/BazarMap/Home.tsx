import React from 'react'
import BazarMapHeader from './BazarMapHeader'
import HeatMap from '../HeatMap'
import FloatingAIButton from './FloatingAIButton'

function Home() {
  return (
    <div className="w-full h-full flex flex-col bg-white px-6 py-4 overflow-y-auto relative">
        <BazarMapHeader />
        <div className="w-full flex-1 mt-">
            <HeatMap />
        </div>
        <FloatingAIButton />
    </div>
  )
}

export default Home