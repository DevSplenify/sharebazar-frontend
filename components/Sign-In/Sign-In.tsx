"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { LogoIcon } from "@components/Svgs/Sign-In/LogoIcon";
import {
  FacebookIcon,
  GoogleIcon,
  AppleIcon,
  OutlookIcon,
  EmailIcon,
  PhoneIcon,
  EyeIcon,
  ShareBazaarLogo,
} from "@components/Svgs/Sign-In/IconSvgs";
import { useToast } from "@components/Toasts/components/Toast";
import { isValidEmail, getEmailError } from "@/lib/validation";

function normalizePhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length >= 10) {
    return digits.startsWith("0") ? `+92${digits.slice(1)}` : `+${digits}`;
  }
  return phone.trim();
}

// Social Login Button
const SocialButton = ({ icon, text, onClick }: { icon: React.ReactNode; text: string; onClick?: () => void }) => (
  <button onClick={onClick} className="w-full flex items-center justify-center gap-3 py-3 px-4 border border-gray-200 rounded-full hover:bg-gray-50 transition-colors">
    {icon}
    <span className="text-gray-700 font-medium">{text}</span>
  </button>
);

export default function SignIn() {
  const [authMethod, setAuthMethod] = useState<"email" | "phone">("email");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const router = useRouter();
  const toast = useToast();

  const handleSignUp = async () => {
    const emailVal = formData.email.trim();
    const phoneVal = normalizePhone(formData.phone);
    if (authMethod === "email") {
      if (!emailVal || !formData.password || !formData.confirmPassword) {
        toast.error({ title: "Error Occurred", description: "Please fill all fields." });
        return;
      }

      // Validate email format
      const emailValidationError = getEmailError(emailVal);
      if (emailValidationError) {
        setEmailError(emailValidationError);
        toast.error({ title: "Invalid Email", description: emailValidationError });
        return;
      }
      setEmailError(null);
    } else {
      if (!phoneVal || !formData.password || !formData.confirmPassword) {
        toast.error({ title: "Error Occurred", description: "Please fill all fields." });
        return;
      }
    }
    if (formData.password !== formData.confirmPassword) {
      toast.error({ title: "Error Occurred", description: "Passwords do not match." });
      return;
    }
    if (formData.password.length < 8) {
      toast.error({ title: "Error Occurred", description: "Password must be at least 8 characters." });
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: authMethod === "email" ? emailVal : undefined,
          phone: authMethod === "phone" ? phoneVal : undefined,
          password: formData.password,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error({
          title: "Error Occurred",
          description: data.error || "Registration failed.",
          action: { label: "Try Again", onClick: () => handleSignUp() },
        });
        return;
      }

      // Handle verification flow
      if (data.verificationType === "email") {
        toast.success({
          title: "Account Created!",
          description: "Please check your email to verify your account before logging in.",
        });
        setTimeout(() => {
          router.push("/sign-in");
          router.refresh();
        }, 800);
      } else if (data.verificationType === "phone") {
        toast.success({
          title: "Account Created!",
          description: "Please verify your phone number to continue.",
        });
        setTimeout(() => {
          router.push(`/sign-in/verify-otp?phone=${encodeURIComponent(data.phone)}&purpose=login`);
          router.refresh();
        }, 800);
      } else {
        // Fallback (shouldn't happen with new flow)
        toast.success({ title: "Account created", description: "Please sign in with your credentials." });
        setTimeout(() => {
          router.push("/sign-in");
          router.refresh();
        }, 800);
      }
    } catch {
      toast.error({
        title: "Error Occurred",
        description: "Something went wrong. Please try again later.",
        action: { label: "Try Again", onClick: () => handleSignUp() },
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row lg:items-stretch bg-[#F8F9FA] p-4 md:p-6 gap-4 md:gap-6 max-w-[1920px] mx-auto">
      {/* Left Side - Your Logo SVG */}
      <div className="hidden lg:flex lg:w-[60%] items-center justify-center relative overflow-hidden rounded-2xl">
        <LogoIcon className="w-full h-full object-contain max-w-[800px]" />
      </div>

      {/* Right Side - Sign In Form */}
      <div className="w-full lg:w-[40%] flex items-start justify-center p-6 md:p-8 bg-white rounded-2xl overflow-y-auto">
        <div className="w-full max-w-md">
          <div className="flex justify-start mb-6">
            <ShareBazaarLogo />
          </div>

          <h1 className="text-3xl font-semibold text-gray-900 text-left mb-8">
            Create account
          </h1>

          <div className="space-y-3 mb-6">
            <SocialButton icon={<FacebookIcon />} text="Continue with Facebook" />
            <SocialButton
              icon={<GoogleIcon />}
              text="Continue with Google"
              onClick={async () => {
                console.log("🔵 [GOOGLE SIGNUP] Button clicked");
                try {
                  console.log("🔵 [GOOGLE SIGNUP] Calling signIn function");
                  await signIn("google", {
                    callbackUrl: "/dashboard",
                  });
                  console.log("🔵 [GOOGLE SIGNUP] SignIn completed");
                } catch (error) {
                  console.error("🔵 [GOOGLE SIGNUP] SignIn error:", error);
                  toast.error({
                    title: "Error Occurred",
                    description: "Failed to sign in with Google. Please try again.",
                  });
                }
              }}
            />
            <SocialButton icon={<AppleIcon />} text="Continue with Apple" />
            <SocialButton icon={<OutlookIcon />} text="Continue with Outlook" />
          </div>

          <div className="flex border-b border-gray-200 mb-6">
            <button
              onClick={() => setAuthMethod("email")}
              className={`flex-1 flex items-center justify-center gap-2 py-3 border-b-2 transition-colors ${
                authMethod === "email" ? "border-primary text-gray-900" : "border-transparent text-gray-400"
              }`}
            >
              <EmailIcon active={authMethod === "email"} />
              <span className="font-medium">Via Email</span>
            </button>
            <button
              onClick={() => setAuthMethod("phone")}
              className={`flex-1 flex items-center justify-center gap-2 py-3 border-b-2 transition-colors ${
                authMethod === "phone" ? "border-primary text-gray-900" : "border-transparent text-gray-400"
              }`}
            >
              <PhoneIcon active={authMethod === "phone"} />
              <span className="font-medium">Via Phone Number</span>
            </button>
          </div>

          {authMethod === "email" ? (
          <div className="space-y-4 mb-6">
              <div>
                <input
                  type="email"
                  placeholder="Email address"
                  value={formData.email}
                  onChange={(e) => {
                    setFormData({ ...formData, email: e.target.value });
                    if (emailError) setEmailError(null);
                  }}
                  onBlur={(e) => {
                    const emailVal = e.target.value.trim();
                    if (emailVal) {
                      const error = getEmailError(emailVal);
                      setEmailError(error);
                    }
                  }}
                  className={`w-full px-5 py-3 bg-[#F8F9FA] rounded-full outline-none transition-colors text-gray-700 placeholder:text-gray-400 placeholder:font-normal placeholder:text-base placeholder:leading-[140%] ${emailError ? "ring-2 ring-red-500" : ""}`}
                />
                {emailError && (
                  <p className="text-red-500 text-sm mt-1 ml-4">{emailError}</p>
                )}
              </div>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full px-5 py-3 bg-[#F8F9FA] rounded-full outline-none transition-colors text-gray-700 placeholder:text-gray-400 placeholder:font-normal placeholder:text-base placeholder:leading-[140%] pr-14"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2"
              >
                <EyeIcon visible={showPassword} />
              </button>
            </div>

            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="w-full px-5 py-3 bg-[#F8F9FA] rounded-full outline-none transition-colors text-gray-700 placeholder:text-gray-400 placeholder:font-normal placeholder:text-base placeholder:leading-[140%] pr-14"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2"
              >
                <EyeIcon visible={showConfirmPassword} />
              </button>
            </div>
          </div>
          ) : (
            <div className="space-y-4 mb-6">
              {/* Phone Number Input */}
              <input
                type="tel"
                placeholder="+92 300 5689123"
                value={formData.phone}
                onChange={(e) => {
                  // Only allow numbers, spaces, and plus sign
                  const value = e.target.value.replace(/[^0-9+\s]/g, '');
                  setFormData({ ...formData, phone: value });
                }}
                className="w-full px-5 py-3 bg-[#F8F9FA] rounded-full outline-none transition-colors text-gray-700 placeholder:text-gray-400 placeholder:font-normal placeholder:text-base placeholder:leading-[140%]"
              />

              {/* Password Input */}
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full px-5 py-3 bg-[#F8F9FA] rounded-full outline-none transition-colors text-gray-700 placeholder:text-gray-400 placeholder:font-normal placeholder:text-base placeholder:leading-[140%] pr-14"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2"
                >
                  <EyeIcon visible={showPassword} />
                </button>
              </div>

              {/* Confirm Password Input */}
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="w-full px-5 py-3 bg-[#F8F9FA] rounded-full outline-none transition-colors text-gray-700 placeholder:text-gray-400 placeholder:font-normal placeholder:text-base placeholder:leading-[140%] pr-14"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2"
                >
                  <EyeIcon visible={showConfirmPassword} />
                </button>
              </div>
            </div>
          )}

          <button
            onClick={handleSignUp}
            disabled={loading}
            className="w-full py-2.5 md:py-3 bg-primary hover:bg-primary/90 disabled:opacity-70 text-white font-semibold rounded-full transition-colors mb-2 md:mb-3"
          >
            {loading ? "Creating account…" : "Sign Up"}
          </button>

          <p className="text-center text-gray-600 text-xs md:text-sm">
            Already have an account?{" "}
            <Link href="/sign-in" className="text-primary font-semibold hover:underline">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
