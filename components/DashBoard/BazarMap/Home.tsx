import React from 'react'
import BazarMapHeader from './BazarMapHeader'
import HeatMap from '../HeatMap'
import FloatingAIButton from './FloatingAIButton'

function Home() {
  return (
    <div className="relative">
        <BazarMapHeader />
        <div className="w-full h-screen mt-4  ">
            <HeatMap />
        </div>
        <FloatingAIButton />
    </div>
  )
}

export default Home