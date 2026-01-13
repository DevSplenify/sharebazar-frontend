import AppLayout from "@components/Layout/AppLayout";
import BazarNewsHome from "@components/Bazar-News/Home";

const BazarNewsPage = () => {
  return (
    <AppLayout>
      <div className="w-full h-full pb-4">
        <BazarNewsHome />
      </div>
    </AppLayout>
  );
};

export default BazarNewsPage;