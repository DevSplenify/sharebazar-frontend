import AppLayout from "@components/Layout/AppLayout";
import BazarCharts from "@components/Bazar-Charts/Home";
const BazarChartsPage = () => {
  return (
    <AppLayout>
      <div className="w-full h-full p-4">
        <h1 className="text-2xl font-bold text-gray-900">Bazar Charts</h1>
        <BazarCharts />
      </div>
    </AppLayout>
  )
}

export default BazarChartsPage;