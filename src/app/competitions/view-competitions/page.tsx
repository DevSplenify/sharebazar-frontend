import React from 'react'
import AppLayout from '@components/Layout/AppLayout' 
import ChallengeDetails from '@components/Competitions/ChallengeDetails'       
function ViewCompetitions() {
  return (
    <AppLayout>
      <div className='w-full h-full'>
        <ChallengeDetails />
      </div>
    </AppLayout>
  )
}

export default ViewCompetitions