import AppLayout from '@components/Layout/AppLayout'    
import SectorsHome from '@components/DashBoard/Sectors/Home'
function SectorsPage() {
  return (
    <AppLayout>
      <div className="w-full h-full">
        <SectorsHome />
      </div>
    </AppLayout>
  )
}

export default SectorsPage