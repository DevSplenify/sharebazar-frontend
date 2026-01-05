import React from 'react'
import BazarMapHeader from './BazarMapHeader'
import HeatMap from '../HeatMap'
function Home() {
  return (
    <div>
        <BazarMapHeader />
        <div className="w-full h-[600px] mt-4 py-4 ">
            <HeatMap />
        </div>
    </div>
  )
}

export default Home