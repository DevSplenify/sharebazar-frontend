"use client";

import { useState, useRef, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { LogoIcon } from "@components/Svgs/Sign-In/LogoIcon";
import { ShareBazaarLogo } from "@components/Svgs/Sign-In/IconSvgs";
import { useToast } from "@components/Toasts/components/Toast";

// Back Arrow Icon
const BackArrowIcon = () => (
  <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="30" height="30" rx="15" fill="#F8F9FA"/>
    <path d="M13.482 19.2625C13.6008 19.2625 13.7195 19.2187 13.8133 19.125C13.9945 18.9437 13.9945 18.6437 13.8133 18.4625L10.3508 15L13.8133 11.5375C13.9945 11.3562 13.9945 11.0562 13.8133 10.875C13.632 10.6937 13.332 10.6937 13.1508 10.875L9.35703 14.6687C9.17578 14.85 9.17578 15.15 9.35703 15.3312L13.1508 19.125C13.2445 19.2187 13.3633 19.2625 13.482 19.2625Z" fill="#80868B"/>
    <path d="M9.79375 15.4688H20.3125C20.5687 15.4688 20.7812 15.2563 20.7812 15C20.7812 14.7438 20.5687 14.5312 20.3125 14.5312H9.79375C9.5375 14.5312 9.325 14.7438 9.325 15C9.325 15.2563 9.5375 15.4688 9.79375 15.4688Z" fill="#010409"/>
  </svg>
);

function VerifyOTPContent() {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds
  const [canResend, setCanResend] = useState(false);
  const inputRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];
  const router = useRouter();
  const searchParams = useSearchParams();
  const phone = searchParams.get("phone");
  const email = searchParams.get("email");
  const purpose = searchParams.get("purpose") || "login"; // "login" or "password_reset"
  const toast = useToast();

  // Auto-focus first input on mount
  useEffect(() => {
    inputRefs[0].current?.focus();
  }, []);

  // Countdown timer
  useEffect(() => {
    if (timeLeft === 0) {
      setCanResend(true);
      return;
    }
    const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  // Auto-submit when 4 digits entered
  useEffect(() => {
    if (otp.every(digit => digit !== "")) {
      handleVerify();
    }
  }, [otp]);

  const handleOtpChange = (index: number, value: string) => {
    // Only allow digits
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(0, 1);
    setOtp(newOtp);

    // Auto-advance to next input
    if (value && index < 3) {
      inputRefs[index + 1].current?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs[index - 1].current?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").replace(/\D/g, "");
    const newOtp = [...otp];
    for (let i = 0; i < Math.min(4, pastedData.length); i++) {
      newOtp[i] = pastedData[i];
    }
    setOtp(newOtp);
    // Focus last filled input
    const lastIndex = Math.min(3, pastedData.length - 1);
    inputRefs[lastIndex].current?.focus();
  };

  const handleVerify = async () => {
    const otpCode = otp.join("");
    if (otpCode.length !== 4) {
      toast.error({ title: "Invalid OTP", description: "Please enter all 4 digits" });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone,
          email,
          otp: otpCode,
          purpose
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        toast.error({
          title: "Verification Failed",
          description: data.error || "Invalid or expired OTP",
          action: { label: "Try Again", onClick: () => {
            setOtp(["", "", "", ""]);
            inputRefs[0].current?.focus();
          }}
        });
        setOtp(["", "", "", ""]);
        inputRefs[0].current?.focus();
        return;
      }

      // Success! Show contextual toast message
      if (purpose === "password_reset") {
        toast.success({
          title: "OTP Verified!",
          description: "You can now reset your password."
        });
        setTimeout(() => {
          router.push(`/sign-in/reset-password?token=${encodeURIComponent(data.token)}`);
          router.refresh();
        }, 800);
      } else {
        toast.success({
          title: "Phone Verified!",
          description: "Your phone number has been verified successfully."
        });
        setTimeout(() => {
          router.push("/dashboard");
          router.refresh();
        }, 800);
      }
    } catch (error) {
      console.error("Verify OTP error:", error);
      toast.error({ title: "Error", description: "Something went wrong. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setLoading(true);
    try {
      const endpoint = purpose === "password_reset"
        ? "/api/auth/forgot-password"
        : "/api/auth/send-login-otp";

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(phone ? { phone, type: "phone" } : { email }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error({
          title: "Error",
          description: data.error || "Failed to resend OTP"
        });
        return;
      }

      toast.success({
        title: "OTP Sent",
        description: purpose === "password_reset"
          ? "A new password reset code has been sent to your phone."
          : "A new verification code has been sent to your phone."
      });

      // Reset timer and inputs
      setTimeLeft(300);
      setCanResend(false);
      setOtp(["", "", "", ""]);
      inputRefs[0].current?.focus();
    } catch (error) {
      console.error("Resend OTP error:", error);
      toast.error({ title: "Error", description: "Failed to resend OTP" });
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row lg:items-stretch bg-[#F8F9FA] p-4 md:p-6 gap-4 md:gap-6 max-w-[1920px] mx-auto">
      {/* Left: Logo SVG */}
      <div className="hidden lg:flex lg:w-[60%] items-center justify-center relative overflow-hidden rounded-2xl">
        <LogoIcon className="w-full h-full object-contain max-w-[800px]" />
      </div>

      {/* Right: OTP Form */}
      <div className="w-full lg:w-[40%] flex items-start justify-center p-6 md:p-8 bg-white rounded-2xl overflow-y-auto">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="flex justify-start mb-6">
            <ShareBazaarLogo />
          </div>

          {/* Back Link */}
          <Link
            href="/sign-in"
            className="inline-flex items-center gap-2 text-gray-900 font-medium mb-8 hover:opacity-70 transition-opacity"
          >
            <BackArrowIcon />
            <span>Back</span>
          </Link>

          {/* Title */}
          <h1 className="text-2xl font-semibold text-gray-900 text-left mb-3">
            {purpose === "password_reset" ? "Reset Your Password" : "Verify Your Account"}
          </h1>

          {/* Description */}
          <p className="text-gray-500 text-sm leading-relaxed mb-2">
            Please enter the {purpose === "password_reset" ? "password reset" : "verification"} code that have been sent to your {phone ? "phone number" : "email address"} <span className="font-medium text-gray-700">{phone || email}</span>
          </p>

          {/* Timer */}
          <p className="text-gray-500 text-sm mb-8">
            OTP will expire in <span className="font-semibold text-gray-900">{formatTime(timeLeft)}</span>
          </p>

          {/* OTP Inputs */}
          <div className="flex justify-center gap-3 mb-6">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={inputRefs[index]}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={index === 0 ? handlePaste : undefined}
                className="w-16 h-16 bg-[#F8F9FA] rounded-xl text-center text-2xl font-semibold text-gray-900 outline-none focus:ring-2 focus:ring-primary transition-all"
                disabled={loading}
                aria-label={`Digit ${index + 1}`}
              />
            ))}
          </div>

          {/* Resend Link */}
          <p className="text-center text-sm mb-8">
            Didn't get OTP?{" "}
            <button
              onClick={handleResend}
              disabled={!canResend || loading}
              className={`font-semibold ${canResend ? "text-primary hover:underline" : "text-gray-400 cursor-not-allowed"}`}
            >
              Send Again
            </button>
          </p>

          {/* Submit Button */}
          <button
            onClick={handleVerify}
            disabled={loading || otp.some(d => !d)}
            className="w-full py-4 bg-primary hover:bg-primary/90 disabled:opacity-50 text-white font-semibold rounded-full transition-colors"
          >
            {loading
              ? "Verifying..."
              : purpose === "password_reset"
              ? "Verify & Reset Password"
              : "Verify & Continue"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function VerifyOTP() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-[#F8F9FA]">
        <div className="text-gray-500">Loading...</div>
      </div>
    }>
      <VerifyOTPContent />
    </Suspense>
  );
}
