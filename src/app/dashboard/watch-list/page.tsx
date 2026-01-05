import AppLayout from '@components/Layout/AppLayout'
import WatchList from '@components/DashBoard/WatchList/Home'

function WatchListPage() {
  return (
    <AppLayout>
      <div className="w-full h-full">
        <WatchList />
      </div>
    </AppLayout>
  )
}

export default WatchListPage