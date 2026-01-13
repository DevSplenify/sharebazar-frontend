import AppLayout from "@components/Layout/AppLayout";
import NotificationsHome from "@components/Notifications/Home";

export default function NotificationsPage() {
  return (
    <AppLayout> 
      <div className="w-full h-full pb-4">
        <NotificationsHome />
      </div>
    </AppLayout>
  );
}   