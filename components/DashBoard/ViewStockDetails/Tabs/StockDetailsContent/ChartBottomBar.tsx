"use client";

import React, { useState } from "react";

// Calendar Icon
const CalendarIcon = () => (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fill-rule="evenodd" clip-rule="evenodd" d="M10.85 3.94531H9.86359V5.91807H7.39764C6.74363 5.91807 6.11641 6.17788 5.65395 6.64033C5.1915 7.10279 4.93169 7.73001 4.93169 8.38402V12.8227H5.91807V10.85H21.7002V19.2342C21.7002 20.0529 21.0393 20.7138 20.2206 20.7138H13.8091V21.7001H20.2206C20.8746 21.7001 21.5018 21.4403 21.9643 20.9779C22.4267 20.5154 22.6865 19.8882 22.6865 19.2342V8.38402C22.6865 7.73001 22.4267 7.10279 21.9643 6.64033C21.5018 6.17788 20.8746 5.91807 20.2206 5.91807H17.7546V3.94531H16.7683V5.91807H10.85V3.94531ZM16.7683 7.89083V6.90445H10.85V7.89083H9.86359V6.90445H7.39764C6.57895 6.90445 5.91807 7.56533 5.91807 8.38402V9.86359H21.7002V8.38402C21.7002 7.56533 21.0393 6.90445 20.2206 6.90445H17.7546V7.89083H16.7683ZM11.6884 17.9026L8.23607 14.4503L7.5456 15.1407L10.1496 17.7546H3.94531V18.741H10.1595L7.5456 21.3549L8.23607 22.0454L11.6884 18.5931L12.0435 18.2478L11.6884 17.9026Z" fill="#010409" />
    </svg>

);

// Chevron Up Icon
const ChevronUpIcon = () => (
    <svg width="19" height="12" viewBox="0 0 19 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M0.986328 7.88999L9.37056 1.47852L17.7548 7.88999" stroke="#010409" stroke-width="0.98638"/>
    </svg>
    
);

// Rectangle/Window Icon
const WindowIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M13.1386 0H2.6435C1.9424 0 1.27001 0.27851 0.774262 0.774262C0.27851 1.27001 0 1.9424 0 2.6435V4.9319H0.98638V2.6435C0.98638 1.72617 1.72617 0.98638 2.6435 0.98638H13.1386C14.0559 0.98638 14.7957 1.72617 14.7957 2.6435V4.9319H15.7821V2.6435C15.7821 1.18366 14.5984 0 13.1386 0ZM0.98638 13.1386C0.98638 14.0559 1.72617 14.7957 2.6435 14.7957H13.1386C14.0559 14.7957 14.7957 14.0559 14.7957 13.1386V10.8502H15.7821V13.1386C15.7821 14.5984 14.5984 15.7821 13.1386 15.7821H2.6435C2.29635 15.7821 1.9526 15.7137 1.63188 15.5809C1.31115 15.448 1.01973 15.2533 0.774262 15.0078C0.528791 14.7623 0.334073 14.4709 0.201224 14.1502C0.0683761 13.8295 0 13.4857 0 13.1386V10.8502H0.98638V13.1386Z" fill="#010409"/>
    </svg>
    
);

interface ChartBottomBarProps {
    currentTime?: string;
}

export default function ChartBottomBar({ currentTime = "12:48:23 UTC" }: ChartBottomBarProps) {
    const [selectedInterval, setSelectedInterval] = useState("1D");
    const [activeTab, setActiveTab] = useState<"pine-editor" | "trading">("pine-editor");

    const intervals = ["1D", "5D", "1M", "3M", "6M", "YTD", "1Y", "5Y", "All"];

    return (
        <div className="w-full bg-white">
            {/* Top Row - Intervals and Time */}
            <div className="flex items-center justify-between px-4 py-2 ">
                {/* Left - Intervals */}
                <div className="flex items-center gap-1">
                    {intervals.map((interval) => (
                        <button
                            key={interval}
                            onClick={() => setSelectedInterval(interval)}
                            className={`px-2 py-1 text-sm font-medium rounded transition-colors cursor-pointer ${selectedInterval === interval
                                    ? "text-gray-900"
                                    : "text-[#010409] hover:text-gray-700 hover:bg-gray-100"
                                }`}
                        >
                            {interval}
                        </button>
                    ))}
                    <div className="w-px h-5 bg-gray-300 " />

                    {/* Calendar Icon */}
                    <button className="p-1.5 hover:bg-gray-100 rounded transition-colors cursor-pointer ml-1">
                        <CalendarIcon />
                    </button>
                </div>

                {/* Right - Time */}
                <span className="text-sm text-[#0F0F0F]">{currentTime}</span>
            </div>

            {/* Bottom Row - Pine Editor / Trading */}
            <div className="flex items-center justify-between">
                {/* Left - Tabs with gray background */}
                <div className="flex flex-1 items-center rounded-l-lg gap-6 bg-gray-100 px-4 py-2">
                    <button
                        onClick={() => setActiveTab("pine-editor")}
                        className={`text-sm font-medium transition-colors cursor-pointer ${activeTab === "pine-editor"
                                ? "text-[#010409]"
                                : "text-[#010409] "
                            }`}
                    >
                        Pine Editor
                    </button>
                    <button
                        onClick={() => setActiveTab("trading")}
                        className={`text-sm font-medium transition-colors cursor-pointer ${activeTab === "trading"
                                ? "text-[#010409]"
                                : "text-[#010409] hover:text-gray-700"
                            }`}
                    >
                        Trading
                    </button>
                </div>

                {/* Right - Icons without background */}
                <div className="flex items-center gap-1 px-4 py-2">
                    <button className="p-1.5 hover:bg-gray-200 rounded transition-colors cursor-pointer">
                        <ChevronUpIcon />
                    </button>
                    <button className="p-1.5 hover:bg-gray-200 rounded transition-colors cursor-pointer">
                        <WindowIcon />
                    </button>
                </div>
            </div>
        </div>
    );
}