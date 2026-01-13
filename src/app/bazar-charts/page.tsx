import AppLayout from "@components/Layout/AppLayout";
import BazarCharts from "@components/Bazar-Charts/Home";
const BazarChartsPage = () => {
  return (
    <AppLayout>
      <div className="w-full h-full pb-4">
        <BazarCharts />
      </div>
    </AppLayout>
  )
}

export default BazarChartsPage;