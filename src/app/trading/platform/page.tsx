import AppLayout from "@components/Layout/AppLayout";
import Platform from "@components/Trading/Platform/Platform";

export default function TradingPlatformPage() {
  return (
    <AppLayout>
      <div className="w-full h-full pb-4">
        <Platform />
      </div>
    </AppLayout>
  );
}

