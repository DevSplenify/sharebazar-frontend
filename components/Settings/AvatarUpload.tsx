"use client";

import React, { useRef } from "react";

// Cloud Upload Icon
const CloudUploadIcon = () => (
  <svg width="22" height="21" viewBox="0 0 22 21" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path fill-rule="evenodd" clip-rule="evenodd" d="M10.2197 13.2197C10.5126 12.9268 10.9874 12.9268 11.2803 13.2197L13.2803 15.2197C13.5732 15.5126 13.5732 15.9874 13.2803 16.2803C12.9874 16.5732 12.5126 16.5732 12.2197 16.2803L11.5 15.5607V19.75C11.5 20.1642 11.1642 20.5 10.75 20.5C10.3358 20.5 10 20.1642 10 19.75V15.5607L9.28033 16.2803C8.98744 16.5732 8.51256 16.5732 8.21967 16.2803C7.92678 15.9874 7.92678 15.5126 8.21967 15.2197L10.2197 13.2197Z" fill="#010409"/>
  <path d="M11.2262 1.5C8.4761 1.5 6.2619 3.70083 6.2619 6.39706C6.2619 6.85922 6.3266 7.30551 6.44729 7.72813C6.94449 7.87162 7.40991 8.0889 7.83045 8.36709C8.17592 8.59561 8.27072 9.06093 8.04219 9.4064C7.81366 9.75187 7.34835 9.84666 7.00288 9.61814C6.62207 9.36623 6.18917 9.18553 5.7233 9.09513C5.50147 9.05209 5.27165 9.02941 5.03571 9.02941C3.0746 9.02941 1.5 10.5982 1.5 12.5147C1.5 14.4312 3.0746 16 5.03571 16C5.44993 16 5.78571 16.3358 5.78571 16.75C5.78571 17.1642 5.44993 17.5 5.03571 17.5C2.26296 17.5 0 15.2764 0 12.5147C0 9.81046 2.16987 7.62207 4.86351 7.53228C4.79673 7.16355 4.7619 6.78413 4.7619 6.39706C4.7619 2.85572 7.66446 0 11.2262 0C14.3843 0 17.0224 2.24369 17.5814 5.22127C19.8813 6.19751 21.5 8.45929 21.5 11.1029C21.5 14.1769 19.3123 16.7343 16.4068 17.3557C16.0018 17.4423 15.6032 17.1841 15.5166 16.7791C15.43 16.374 15.6881 15.9754 16.0932 15.8888C18.3329 15.4098 20 13.443 20 11.1029C20 8.96622 18.6107 7.14087 16.6624 6.47463C16.1538 6.30072 15.6068 6.20588 15.0357 6.20588C14.4531 6.20588 13.8955 6.30458 13.3783 6.48526C12.9872 6.62185 12.5595 6.41557 12.4229 6.02453C12.2863 5.63348 12.4926 5.20575 12.8836 5.06916C13.5579 4.83364 14.2826 4.70588 15.0357 4.70588C15.3312 4.70588 15.6223 4.72555 15.9077 4.76367C15.227 2.86631 13.3922 1.5 11.2262 1.5Z" fill="#010409"/>
  </svg>
  
);

interface AvatarUploadProps {
  currentAvatar?: string;
  onAvatarChange?: (file: File, preview: string) => void;
}

export default function AvatarUpload({ currentAvatar, onAvatarChange }: AvatarUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const preview = reader.result as string;
        if (onAvatarChange) {
          onAvatarChange(file, preview);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const preview = reader.result as string;
        if (onAvatarChange) {
          onAvatarChange(file, preview);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex items-start gap-6">
      {/* Current Avatar */}
      <div className="shrink-0">
        <div className="w-20 h-20 rounded-full overflow-hidden bg-gray-200 flex items-center justify-center">
          {currentAvatar ? (
            <img src={currentAvatar} alt="Avatar" className="w-full h-full object-cover" />
          ) : (
            <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="22" cy="22" r="22" fill="#f8b4d9" />
              <ellipse cx="22" cy="14" rx="12" ry="10" fill="#3d2314" />
              <circle cx="12" cy="16" r="5" fill="#3d2314" />
              <circle cx="32" cy="16" r="5" fill="#3d2314" />
              <circle cx="10" cy="22" r="4" fill="#3d2314" />
              <circle cx="34" cy="22" r="4" fill="#3d2314" />
              <ellipse cx="22" cy="8" rx="8" ry="5" fill="#3d2314" />
              <ellipse cx="22" cy="22" rx="9" ry="10" fill="#8B6914" />
              <ellipse cx="18" cy="21" rx="1.8" ry="2.2" fill="#1a1a1a" />
              <ellipse cx="26" cy="21" rx="1.8" ry="2.2" fill="#1a1a1a" />
              <circle cx="18.5" cy="20" r="0.7" fill="white" />
              <circle cx="26.5" cy="20" r="0.7" fill="white" />
              <path d="M15 18C15.5 17 17 16.5 19 17" stroke="#3d2314" strokeWidth="1" strokeLinecap="round" />
              <path d="M29 18C28.5 17 27 16.5 25 17" stroke="#3d2314" strokeWidth="1" strokeLinecap="round" />
              <ellipse cx="22" cy="24" rx="1.2" ry="0.8" fill="#7a5a10" />
              <path d="M19 27C20 28.5 24 28.5 25 27" stroke="#1a1a1a" strokeWidth="1" strokeLinecap="round" />
              <ellipse cx="12" cy="23" rx="1.5" ry="2" fill="#8B6914" />
              <ellipse cx="32" cy="23" rx="1.5" ry="2" fill="#8B6914" />
              <path d="M14 38C14 34 18 32 22 32C26 32 30 34 30 38" fill="#5a4a3a" />
            </svg>
          )}
        </div>
      </div>

      {/* Upload Area */}
      <div className="flex-1">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
        <div
          onClick={handleClick}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          className="border border-gray-300 rounded-lg p-6 cursor-pointer hover:border-gray-400 transition-colors"
        >
          <div className="flex flex-col items-center justify-center gap-2">
            <CloudUploadIcon />
            <p className="text-sm text-center">
              <span className="font-medium text-[#010409]">Click to upload</span>
              <span className="text-gray-500"> or drag and drop</span>
            </p>
            <p className="text-xs text-gray-500 text-center">
              SVG, PNG, JPG, or GIF (max 800x400px)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

