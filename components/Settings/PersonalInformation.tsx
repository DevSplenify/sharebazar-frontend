"use client";

import React, { useState } from "react";
import KYCVerificationBanner from "./KYCVerificationBanner";
import AvatarUpload from "./AvatarUpload";

export default function PersonalInformation() {
  const [displayName, setDisplayName] = useState("Jackie Brad");
  const [username, setUsername] = useState("jackiebrad");
  const [bio, setBio] = useState("Goodluck!");
  const [avatarPreview, setAvatarPreview] = useState<string>("/avatar.png");

  const handleSave = () => {
    console.log("Saving changes...", { displayName, username, bio, avatarPreview });
    // Handle save logic here
  };

  const handleAvatarChange = (file: File, preview: string) => {
    console.log("Avatar changed:", file);
    setAvatarPreview(preview);
    // Handle avatar upload logic here
  };

  return (
    <div className="w-full flex flex-col border border-[#DADCE0] rounded-xl p-6">
      {/* KYC Verification Banner */}
      <KYCVerificationBanner />

      {/* Section Title */}
      <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-6">Personal Information</h2>

      {/* Form Fields */}
      <div className="space-y-6">
        {/* Your Avatar Section - Two Column Layout */}
        <div className="flex gap-6">
          {/* Left Column - Text */}
          <div className="w-1/3">
            <label className="block text-base font-medium text-[#010409] mb-1">
              Your Avatar
            </label>
            <p className="text-sm text-[#80868B]">
              Choose your best picture that represent you
            </p>
          </div>

          {/* Right Column - Avatar and Upload Area */}
          <div className="flex-1">
            <AvatarUpload currentAvatar={avatarPreview} onAvatarChange={handleAvatarChange} />
          </div>
        </div>
        <div className="h-px bg-gray-200 my-6" />

        {/* Display Name Field - Two Column Layout */}
        <div className="flex gap-6">
          {/* Left Column - Label and Helper Text */}
          <div className="w-1/3">
            <label className="block text-base font-medium text-[#010409] mb-1">
              Display Name
            </label>
            <p className="text-sm text-[#80868B]">
              This will be displayed on your profile
            </p>
          </div>

          {/* Right Column - Input Field */}
          <div className="flex-1">
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full px-4 py-3 bg-[#F8F9FA] border border-[#E8EAED] rounded-lg outline-none transition-colors text-[#010409] placeholder:text-gray-400 focus:border-[#8025EC]"
              placeholder="Enter your display name"
            />
          </div>
        </div>

        {/* Username Field - Two Column Layout */}
        <div className="flex gap-6">
          {/* Left Column - Label and Helper Text */}
          <div className="w-1/3">
            <label className="block text-base font-medium text-[#010409] mb-1">
              Username
            </label>
            <p className="text-sm text-[#80868B]">
              Everyone can search your account with this
            </p>
          </div>

          {/* Right Column - Input Field with Divider */}
          <div className="flex-1">
            <div className="flex bg-[#F8F9FA] items-center border border-[#E8EAED] rounded-lg">
              <span className="px-4 text-[#BDC1C6]">poptrade.com/</span>
              <div className="w-px self-stretch bg-[#E8EAED]"></div>
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="flex-1 px-4 py-3 bg-transparent outline-none text-[#010409] placeholder:text-gray-400"
                placeholder="username"
              />
            </div>
          </div>
        </div>

        {/* Bio Field - Two Column Layout */}
        <div className="flex gap-6">
          {/* Left Column - Label and Helper Text */}
          <div className="w-1/3">
            <label className="block text-base font-medium text-[#010409] mb-1">
              Bio
            </label>
            <p className="text-sm text-[#80868B]">
              Write your short description about yourself
            </p>
          </div>

          {/* Right Column - Textarea Field */}
          <div className="flex-1">
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 bg-[#F8F9FA] border border-[#E8EAED] rounded-lg outline-none transition-colors text-[#80868B] placeholder:text-[#80868B] resize-none focus:border-[#8025EC]"
              placeholder="Write your bio..."
            />
          </div>
        </div>
      </div>
      <div className="h-px bg-gray-200 my-6" />

      {/* Save Changes Button */}
      <div className="flex justify-end">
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

