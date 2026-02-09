import { Suspense } from "react";
import Login from "@components/Sign-In/Login";

export default function SignInPage() {
  return (
    <Suspense>
      <Login />
    </Suspense>
  );
}
