"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogoIcon } from "@components/Svgs/Sign-In/LogoIcon";
import { ShareBazaarLogo } from "@components/Svgs/Sign-In/IconSvgs";
import { useToast } from "@components/Toasts/components/Toast";

function normalizePhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length >= 10) {
    return digits.startsWith("0") ? `+92${digits.slice(1)}` : `+${digits}`;
  }
  return phone.trim();
}

const BackArrowIcon = () => (
  <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="30" height="30" rx="15" fill="#F8F9FA"/>
    <path d="M13.482 19.2625C13.6008 19.2625 13.7195 19.2187 13.8133 19.125C13.9945 18.9437 13.9945 18.6437 13.8133 18.4625L10.3508 15L13.8133 11.5375C13.9945 11.3562 13.9945 11.0562 13.8133 10.875C13.632 10.6937 13.332 10.6937 13.1508 10.875L9.35703 14.6687C9.17578 14.85 9.17578 15.15 9.35703 15.3312L13.1508 19.125C13.2445 19.2187 13.3633 19.2625 13.482 19.2625Z" fill="#80868B"/>
    <path d="M9.79375 15.4688H20.3125C20.5687 15.4688 20.7812 15.2563 20.7812 15C20.7812 14.7438 20.5687 14.5312 20.3125 14.5312H9.79375C9.5375 14.5312 9.325 14.7438 9.325 15C9.325 15.2563 9.5375 15.4688 9.79375 15.4688Z" fill="#010409"/>
  </svg>
);

export default function ForgotPassword() {
  const [method, setMethod] = useState<"email" | "phone">("email");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"request" | "otp">("request");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const toast = useToast();

  const handleRequestReset = async () => {
    if (method === "email") {
      if (!email.trim()) {
        toast.error({ title: "Error Occurred", description: "Enter your email address." });
        return;
      }
    } else {
      if (!normalizePhone(phone)) {
        toast.error({ title: "Error Occurred", description: "Enter your phone number." });
        return;
      }
    }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: method,
          email: method === "email" ? email.trim().toLowerCase() : undefined,
          phone: method === "phone" ? normalizePhone(phone) : undefined,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error({
          title: "Error Occurred",
          description: data.error || "Request failed.",
          action: { label: "Try Again", onClick: () => handleRequestReset() },
        });
        return;
      }
      if (method === "email") {
        toast.success({
          title: "Message Sent",
          description: "A reset link has been sent to your email. Check your inbox (and spam folder).",
        });
        router.push("/sign-in/reset-link?channel=email");
        return;
      }
        toast.success({
          title: "Message Sent",
          description: "We've sent a 6-digit code to your phone. Enter it below.",
        });
      setStep("otp");
    } catch {
      toast.error({
        title: "Error Occurred",
        description: "Something went wrong. Please try again later.",
        action: { label: "Try Again", onClick: () => handleRequestReset() },
      });
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!otp.trim() || otp.length !== 6) {
      toast.error({ title: "Error Occurred", description: "Enter the 6-digit code we sent." });
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: normalizePhone(phone), otp: otp.trim() }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error({
          title: "Error Occurred",
          description: data.error || "Invalid or expired code.",
          action: { label: "Try Again", onClick: () => handleVerifyOtp() },
        });
        return;
      }
      if (data.token) {
        router.push(`/sign-in/reset-password?token=${encodeURIComponent(data.token)}`);
        return;
      }
    } catch {
      toast.error({
        title: "Error Occurred",
        description: "Verification failed. Please try again later.",
        action: { label: "Try Again", onClick: () => handleVerifyOtp() },
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col lg:flex-row bg-[#F8F9FA] p-4 md:p-6 gap-4 md:gap-6">
      <div className="hidden lg:flex lg:w-[60%] relative rounded-2xl overflow-hidden">
        <LogoIcon className="w-full h-full object-cover" />
      </div>

      <div className="w-full lg:w-[40%] flex items-start p-6 md:py-8 md:px-8 bg-white rounded-2xl overflow-auto">
        <div className="w-full max-w-full">
          <div className="flex justify-start mb-6">
            <ShareBazaarLogo />
          </div>

          <Link
            href={step === "otp" ? "#" : "/sign-in"}
            onClick={step === "otp" ? () => setStep("request") : undefined}
            className="inline-flex items-center gap-2 text-gray-900 font-medium mb-8 hover:opacity-70 transition-opacity"
          >
            <BackArrowIcon />
            <span>Back</span>
          </Link>

          <h1 className="text-2xl font-semibold text-gray-900 text-left mb-3">
            Forgot Password?
          </h1>

          {step === "request" ? (
            <>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                Enter your registered email or phone to receive a reset link or code
              </p>

              <div className="flex border-b border-gray-200 mb-6">
                <button
                  type="button"
                  onClick={() => setMethod("email")}
                  className={`flex-1 py-3 border-b-2 transition-colors font-medium ${
                    method === "email" ? "border-primary text-gray-900" : "border-transparent text-gray-400"
                  }`}
                >
                  Email
                </button>
                <button
                  type="button"
                  onClick={() => setMethod("phone")}
                  className={`flex-1 py-3 border-b-2 transition-colors font-medium ${
                    method === "phone" ? "border-primary text-gray-900" : "border-transparent text-gray-400"
                  }`}
                >
                  Phone
                </button>
              </div>

              {method === "email" ? (
                <div className="relative mb-6">
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-5 py-3 bg-[#F8F9FA] rounded-full outline-none transition-colors text-gray-700 placeholder:text-gray-400"
                  />
                </div>
              ) : (
                <div className="mb-6">
                  <input
                    type="tel"
                    placeholder="+92 300 5689123"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/[^0-9+\s]/g, ""))}
                    className="w-full px-5 py-3 bg-[#F8F9FA] rounded-full outline-none transition-colors text-gray-700 placeholder:text-gray-400"
                  />
                </div>
              )}

              <button
                onClick={handleRequestReset}
                disabled={loading}
                className="w-full py-4 bg-primary hover:bg-primary/90 disabled:opacity-70 text-white font-semibold rounded-full transition-colors"
              >
                {method === "email" ? (loading ? "Sending…" : "Get Link") : (loading ? "Sending…" : "Send OTP")}
              </button>
            </>
          ) : (
            <>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                Enter the 6-digit code we sent to {normalizePhone(phone)}
              </p>

              <div className="mb-6">
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="000000"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  className="w-full px-5 py-3 bg-[#F8F9FA] rounded-full outline-none transition-colors text-gray-700 placeholder:text-gray-400 text-center text-lg tracking-widest"
                />
              </div>

              <button
                onClick={handleVerifyOtp}
                disabled={loading}
                className="w-full py-4 bg-primary hover:bg-primary/90 disabled:opacity-70 text-white font-semibold rounded-full transition-colors"
              >
                {loading ? "Verifying…" : "Verify & Reset Password"}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
