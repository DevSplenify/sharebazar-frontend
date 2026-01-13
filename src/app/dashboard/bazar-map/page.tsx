import AppLayout from '@components/Layout/AppLayout'
import BazarMapHome from '@components/DashBoard/BazarMap/Home'
function BazarMapPage() {
  return (
    <AppLayout>
      <div className="w-full h-full pb-4">
         <BazarMapHome />
      </div>
    </AppLayout>
  )
}

export default BazarMapPage