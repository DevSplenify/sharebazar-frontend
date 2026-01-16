"use client";

import React from "react";

interface AnnouncementItem {
    type: string;
    count: number;
    color: string;
}

interface AnnouncementTimelineCardProps {
    date: string;
    day: string;
    items: AnnouncementItem[];
    isSelected?: boolean;
}

export default function AnnouncementTimelineCard({
    date,
    day,
    items,
    isSelected = false,
}: AnnouncementTimelineCardProps) {
    return (
        <div
            className={`flex pl-1.5 py-2  border bg-white ${
                isSelected
                    ? "border-primary rounded-2xl"
                    : "border-gray-200 rounded-2xl"
            }`}
        >
            {/* Left Side - Date Block */}
            <div className="px-4 py-3 flex flex-col items-center justify-center min-w-[80px] m-2 rounded-lg bg-purple-50">
                <span className="text-sm font-bold text-[#010409]">
                    {date}
                </span>
                <span className="text-xs mt-0.5 text-[#80868B] font-bold">
                    {day}
                </span>
            </div>
            
            {/* Right Side - Announcement Details */}
            <div className="flex-1 p-4 bg-white rounded-r-2xl">
                {items.length === 0 ? (
                    <p className="text-sm text-[#010409]">No Announcements.</p>
                ) : (
                    <div className="space-y-1">
                        {items.map((item, itemIndex) => (
                            <div key={itemIndex} className="flex items-center gap-2">
                                <div className={`w-4 h-2 rounded-full ${item.color}`} />
                                <span className="text-sm text-[#010409]">
                                    {item.count} <span className="text-[#80868B]">{item.type}</span>
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

