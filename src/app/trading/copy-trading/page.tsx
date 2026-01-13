import AppLayout from "@components/Layout/AppLayout";
import CopyTradingHome from "@components/Trading/Copy-Trading/Home";

export default function CopyTradingPage() {
  return (
    <AppLayout>
      <div className="w-full h-full pb-4">
        <CopyTradingHome />
      </div>
    </AppLayout>
  );
}