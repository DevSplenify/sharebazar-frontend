import AppLayout from "@components/Layout/AppLayout";
import BazarBaatcheetHome from "@components/Bazar-Baatcheet/Home";

const BazarBaatcheetPage = () => {
  return (
    <AppLayout>
      <div className="w-full h-full pb-4">
        <BazarBaatcheetHome />
      </div>
    </AppLayout>
  )
}

export default BazarBaatcheetPage;