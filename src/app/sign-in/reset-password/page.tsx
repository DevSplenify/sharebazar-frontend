import { Suspense } from "react";
import ResetPassword from "@components/Sign-In/Reset-Password/Reset-Password";

export default function ResetPasswordPage() {
  return (
    <Suspense>
      <ResetPassword />
    </Suspense>
  );
}
