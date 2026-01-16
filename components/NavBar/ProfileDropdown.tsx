"use client";

import React from "react";
import { useRouter } from "next/navigation";

interface ProfileDropdownProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function ProfileDropdown({ isOpen, onClose }: ProfileDropdownProps) {
    const router = useRouter();
    
    if (!isOpen) return null;

    const menuItems = [
        { id: "account", label: "My Account", isLogout: false, href: "/account" },
        { id: "notifications", label: "Notifications", isLogout: false, href: "/notifications" },
        { id: "settings", label: "Settings", isLogout: false, href: "/settings" },
        { id: "logout", label: "Logout", isLogout: true, href: null },
    ];

    return (
        <div
            className="w-[300px] bg-white rounded-[20px] shadow-[0_4px_24px_rgba(0,0,0,0.12)] overflow-visible p-4 z-[9999] relative"
            style={{ fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}
        >
            {/* Top Section - Avatar Pill */}
            <div
                className="inline-flex items-center gap-2 bg-[#f8f9fa] border border-[#DADCE0] rounded-full pl-1.5 pr-5 py-1 mb-4"
            >
                {/* Avatar - Cartoon Character */}
                <div className="w-8 h-8 rounded-full overflow-hidden bg-[#f8b4d9] flex items-center justify-center shrink-0 relative">
                    <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                        {/* Background circle */}
                        <circle cx="22" cy="22" r="22" fill="#f8b4d9" />

                        {/* Hair - Afro style */}
                        <ellipse cx="22" cy="14" rx="12" ry="10" fill="#3d2314" />
                        <circle cx="12" cy="16" r="5" fill="#3d2314" />
                        <circle cx="32" cy="16" r="5" fill="#3d2314" />
                        <circle cx="10" cy="22" r="4" fill="#3d2314" />
                        <circle cx="34" cy="22" r="4" fill="#3d2314" />
                        <ellipse cx="22" cy="8" rx="8" ry="5" fill="#3d2314" />

                        {/* Face */}
                        <ellipse cx="22" cy="22" rx="9" ry="10" fill="#8B6914" />

                        {/* Eyes */}
                        <ellipse cx="18" cy="21" rx="1.8" ry="2.2" fill="#1a1a1a" />
                        <ellipse cx="26" cy="21" rx="1.8" ry="2.2" fill="#1a1a1a" />

                        {/* Eye highlights */}
                        <circle cx="18.5" cy="20" r="0.7" fill="white" />
                        <circle cx="26.5" cy="20" r="0.7" fill="white" />

                        {/* Eyebrows */}
                        <path d="M15 18C15.5 17 17 16.5 19 17" stroke="#3d2314" strokeWidth="1" strokeLinecap="round" />
                        <path d="M29 18C28.5 17 27 16.5 25 17" stroke="#3d2314" strokeWidth="1" strokeLinecap="round" />

                        {/* Nose */}
                        <ellipse cx="22" cy="24" rx="1.2" ry="0.8" fill="#7a5a10" />

                        {/* Smile */}
                        <path d="M19 27C20 28.5 24 28.5 25 27" stroke="#1a1a1a" strokeWidth="1" strokeLinecap="round" />

                        {/* Ears */}
                        <ellipse cx="12" cy="23" rx="1.5" ry="2" fill="#8B6914" />
                        <ellipse cx="32" cy="23" rx="1.5" ry="2" fill="#8B6914" />

                        {/* Body/Shirt hint */}
                        <path d="M14 38C14 34 18 32 22 32C26 32 30 34 30 38" fill="#5a4a3a" />
                    </svg>
                </div>

                {/* Greeting */}
                <span className="text-sm text-[#1a1a1a] tracking-[-0.01em]">
                    Hi, Jackie Brad!
                </span>
            </div>

            {/* Menu Card */}
            <div className="bg-white rounded-[16px] border border-[#e8e8e8] overflow-hidden">
                {menuItems.map((item, index) => (
                    <React.Fragment key={item.id}>
                        {index > 0 && (
                            <div className="h-px bg-[#ebebeb] mx-0" />
                        )}
                        <button
                            onClick={() => {
                                if (item.id === "logout") {
                                    console.log("Logout clicked");
                                    // Handle logout logic here
                                } else if (item.href) {
                                    router.push(item.href);
                                }
                                onClose();
                            }}
                            className="w-full flex items-center justify-between px-5 py-4 hover:bg-[#fafafa] transition-colors duration-150 active:bg-[#f5f5f5]"
                        >
                            <span
                                className={`text-sm font-medium tracking-[-0.01em] ${item.isLogout ? 'text-[#FF383C]' : 'text-[#1a1a1a]'
                                    }`}
                            >
                                {item.label}
                            </span>

                            {/* Right Arrow */}
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12.0253 15.6834C11.8669 15.6834 11.7086 15.6251 11.5836 15.5001C11.3419 15.2584 11.3419 14.8584 11.5836 14.6168L16.2003 10.0001L11.5836 5.38343C11.3419 5.14176 11.3419 4.74176 11.5836 4.5001C11.8253 4.25843 12.2253 4.25843 12.4669 4.5001L17.5253 9.55843C17.7669 9.8001 17.7669 10.2001 17.5253 10.4418L12.4669 15.5001C12.3419 15.6251 12.1836 15.6834 12.0253 15.6834Z" fill="#010409" />
                                <path d="M16.941 10.625H2.91602C2.57435 10.625 2.29102 10.3417 2.29102 10C2.29102 9.65833 2.57435 9.375 2.91602 9.375H16.941C17.2827 9.375 17.566 9.65833 17.566 10C17.566 10.3417 17.2827 10.625 16.941 10.625Z" fill="#010409" />
                            </svg>

                        </button>
                    </React.Fragment>
                ))}
            </div>
        </div>
    );
}