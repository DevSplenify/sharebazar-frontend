"use client";

import React, { useState } from "react";
import { EyeIcon } from "@components/Svgs/Sign-In/IconSvgs";

// Lock Icon
const LockIcon = () => (
  <svg className="w-5 h-5 md:w-6 md:h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9 16C9 16.5523 8.55229 17 8 17C7.44772 17 7 16.5523 7 16C7 15.4477 7.44772 15 8 15C8.55229 15 9 15.4477 9 16Z" fill="#80868B" />
    <path d="M13 16C13 16.5523 12.5523 17 12 17C11.4477 17 11 16.5523 11 16C11 15.4477 11.4477 15 12 15C12.5523 15 13 15.4477 13 16Z" fill="#80868B" />
    <path d="M16 17C16.5523 17 17 16.5523 17 16C17 15.4477 16.5523 15 16 15C15.4477 15 15 15.4477 15 16C15 16.5523 15.4477 17 16 17Z" fill="#80868B" />
    <path fillRule="evenodd" clipRule="evenodd" d="M5.25 8V9.30277C5.02317 9.31872 4.80938 9.33948 4.60825 9.36652C3.70814 9.48754 2.95027 9.74643 2.34835 10.3483C1.74643 10.9503 1.48754 11.7081 1.36652 12.6082C1.24996 13.4752 1.24998 14.5775 1.25 15.9451V16.0549C1.24998 17.4225 1.24996 18.5248 1.36652 19.3918C1.48754 20.2919 1.74643 21.0497 2.34835 21.6516C2.95027 22.2536 3.70814 22.5125 4.60825 22.6335C5.47522 22.75 6.57754 22.75 7.94513 22.75H16.0549C17.4225 22.75 18.5248 22.75 19.3918 22.6335C20.2919 22.5125 21.0497 22.2536 21.6517 21.6516C22.2536 21.0497 22.5125 20.2919 22.6335 19.3918C22.75 18.5248 22.75 17.4225 22.75 16.0549V15.9451C22.75 14.5775 22.75 13.4752 22.6335 12.6082C22.5125 11.7081 22.2536 10.9503 21.6517 10.3483C21.0497 9.74643 20.2919 9.48754 19.3918 9.36652C19.1906 9.33948 18.9768 9.31872 18.75 9.30277V8C18.75 4.27208 15.7279 1.25 12 1.25C8.27208 1.25 5.25 4.27208 5.25 8ZM12 2.75C9.10051 2.75 6.75 5.10051 6.75 8V9.25344C7.12349 9.24999 7.52152 9.24999 7.94499 9.25H16.0549C16.4783 9.24999 16.8765 9.24999 17.25 9.25344V8C17.25 5.10051 14.8995 2.75 12 2.75ZM4.80812 10.8531C4.07435 10.9518 3.68577 11.1322 3.40901 11.409C3.13225 11.6858 2.9518 12.0743 2.85315 12.8081C2.75159 13.5635 2.75 14.5646 2.75 16C2.75 17.4354 2.75159 18.4365 2.85315 19.1919C2.9518 19.9257 3.13225 20.3142 3.40901 20.591C3.68577 20.8678 4.07435 21.0482 4.80812 21.1469C5.56347 21.2484 6.56459 21.25 8 21.25H16C17.4354 21.25 18.4365 21.2484 19.1919 21.1469C19.9257 21.0482 20.3142 20.8678 20.591 20.591C20.8678 20.3142 21.0482 19.9257 21.1469 19.1919C21.2484 18.4365 21.25 17.4354 21.25 16C21.25 14.5646 21.2484 13.5635 21.1469 12.8081C21.0482 12.0743 20.8678 11.6858 20.591 11.409C20.3142 11.1322 19.9257 10.9518 19.1919 10.8531C18.4365 10.7516 17.4354 10.75 16 10.75H8C6.56459 10.75 5.56347 10.7516 4.80812 10.8531Z" fill="#80868B" />
  </svg>
);

// Toggle Switch Component
const ToggleSwitch = ({ isOn, onToggle }: { isOn: boolean; onToggle: () => void }) => {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#8025EC] focus:ring-offset-2 ${
        isOn ? "bg-[#8025EC]" : "bg-gray-300"
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
          isOn ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  );
};

export default function AccountSecurity() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [googleAuthEnabled, setGoogleAuthEnabled] = useState(false);
  const [emailVerificationEnabled, setEmailVerificationEnabled] = useState(true);

  const handleSave = () => {
    console.log("Saving account security changes...", {
      password,
      confirmPassword,
      googleAuthEnabled,
      emailVerificationEnabled,
    });
    // Handle save logic here
  };

  return (
    <div className="w-full flex flex-col border border-[#DADCE0] rounded-xl p-6">
      <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-6">Account Security</h2>

      <div className="h-px bg-gray-200 mb-8" />

      {/* Change Password Section */}
      <div className="mb-8">
        <h3 className="text-base font-semibold text-gray-900 mb-4">Change Password</h3>
        <div className="space-y-4">
          {/* Password Input */}
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2">
              <LockIcon />
            </div>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-11 md:pl-14 pr-14 py-3 bg-[#F8F9FA] rounded-full outline-none transition-colors text-gray-700 placeholder:text-gray-400 placeholder:font-normal placeholder:text-base placeholder:leading-[140%]"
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
            <div className="absolute left-4 top-1/2 -translate-y-1/2">
              <LockIcon />
            </div>
            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm New Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full pl-11 md:pl-14 pr-14 py-3 bg-[#F8F9FA] rounded-full outline-none transition-colors text-gray-700 placeholder:text-gray-400 placeholder:font-normal placeholder:text-base placeholder:leading-[140%]"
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
      </div>

      {/* Divider */}
      <div className="h-px bg-gray-200 mb-8" />

      {/* Account Information Section */}
      <div className="mb-8">
        <h3 className="text-base font-semibold text-gray-900 mb-4">Account Information</h3>
        <div className="space-y-6">
          {/* Email Address - Two Column Layout */}
          <div className="flex gap-6">
            {/* Left Column - Label and Helper Text */}
            <div className="w-1/2">
              <label className="block text-base font-medium text-[#010409] mb-1">
                Email Address
              </label>
              <p className="text-sm text-[#80868B]">
                If you need to change your email address, please contact{" "}
                <button className="text-[#8025EC] hover:underline">Customer Service</button>.
              </p>
            </div>

            {/* Right Column - Input Field */}
            <div className="flex-1">
              <div className="w-full px-4 py-3 bg-[#F8F9FA] rounded-lg">
                <span className="text-sm text-[#80868B]">j********d@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Wallet address - Two Column Layout */}
          <div className="flex gap-6">
            {/* Left Column - Label and Helper Text */}
            <div className="w-1/3">
              <label className="block text-base font-medium text-[#010409] mb-1">
                Wallet address
              </label>
              <p className="text-sm text-[#80868B]">
                Log in with your preferred wallet address.
              </p>
            </div>

            {/* Right Column - Button */}
            <div className="flex-1 flex items-center justify-end">
              <button className="bg-[#8025EC] text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-[#6b1fc4] transition-colors">
                Set Address
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-gray-200 mb-8" />

      {/* Security settings Section */}
      <div className="mb-8">
        <h3 className="text-base font-semibold text-gray-900 mb-4">Security settings</h3>
        <div className="space-y-6">
          {/* Google Authenticator (2FA) */}
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-900 mb-1">
                Google Authenticator (2FA)
              </label>
              <p className="text-xs text-gray-500">
                Use the Authenticator to get verification codes for better security.
              </p>
            </div>
            <div className="ml-4">
              <ToggleSwitch
                isOn={googleAuthEnabled}
                onToggle={() => setGoogleAuthEnabled(!googleAuthEnabled)}
              />
            </div>
          </div>

          {/* E-mail address verification (2FA) */}
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-900 mb-1">
                E-mail address verification (2FA)
              </label>
              <p className="text-xs text-gray-500">
                If you need to change your email address, please contact{" "}
                <button className="text-[#8025EC] hover:underline">Customer Service</button>.
              </p>
            </div>
            <div className="ml-4">
              <ToggleSwitch
                isOn={emailVerificationEnabled}
                onToggle={() => setEmailVerificationEnabled(!emailVerificationEnabled)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Save Changes Button */}
      <div className="flex justify-end mt-8">
        <button
          onClick={handleSave}
          className="bg-[#8025EC] text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-[#6b1fc4] transition-colors"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}
