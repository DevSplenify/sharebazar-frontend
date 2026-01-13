import AppLayout from "@components/Layout/AppLayout";
import HelpSupportHome from "@components/Help-Support/Home";

export default function HelpSupportPage() {
  return (
    <AppLayout> 
      <div className="w-full h-full pb-4">
        <HelpSupportHome />
      </div>
    </AppLayout>
  );
}