"use client";

import React from "react";

export interface ChatListItemProps {
    /** Chat icon component */
    icon: React.ReactNode;
    /** Chat title */
    title: string;
    /** Timestamp */
    timestamp: string;
    /** Last message or description */
    description: string;
    /** Whether the chat has new/active messages */
    isActive?: boolean;
    /** Whether this chat is currently selected */
    isSelected?: boolean;
    /** Callback when chat is clicked */
    onClick?: () => void;
}

/**
 * ChatListItem component for displaying individual chat items in the left sidebar
 */
export default function ChatListItem({
    icon,
    title,
    timestamp,
    description,
    isActive = false,
    isSelected = false,
    onClick,
}: ChatListItemProps) {
    return (
        <div
            onClick={onClick}
            className={`flex items-start gap-3 py-3 pl-1 pr-2 hover:bg-gray-50 rounded-xl cursor-pointer transition-colors ${
                isSelected ? "bg-gray-100  " : ""
            }`}
        >
            {/* Icon - Fixed size wrapper to ensure all icons appear same size */}
            <div className="w-10 h-10 shrink-0 flex items-center justify-center overflow-hidden">
                {icon}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
                {/* Title and Timestamp Row */}
                <div className="flex items-center justify-between mb-1">
                    <h3 className="text-sm font-medium text-[#010409] truncate">{title}</h3>
                    <span className="text-xs text-gray-500 ml-2 shrink-0">{timestamp}</span>
                </div>

                {/* Description */}
                <p className="text-xs text-gray-600 line-clamp-2">{description}</p>
            </div>

            {/* Activity Indicator */}
            <div className="shrink-0 pt-1">
                <div
                    className={`w-2.5 h-2.5 rounded-full ${
                        isActive ? "bg-primary" : "bg-[#80868B]"
                    }`}
                />
            </div>
        </div>
    );
}

