import AppLayout from "@components/Layout/AppLayout";
import SettingsHome from "@components/Settings/Home";

export default function SettingsPage() {
  return (
    <AppLayout>
      <div className="w-full h-full pb-4">
        <SettingsHome />
      </div>
    </AppLayout>
  );
}