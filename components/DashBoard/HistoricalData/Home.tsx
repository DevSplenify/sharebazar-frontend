"use client";

import React, { useState } from "react";
import BazaarAIChatWrapper from "@components/Ai-Chat/BazaarAIChatWrapper";
import StockIndicesScroll from '../../Trading/Trading-View/Stockindicesscroll';
import { BazaarAIIcon } from "../GainersAndDecliners/Icons";
import ScreenerList from "../BazarScreeners/ScreenerList";

export default function Home() {
    const [activeTab, setActiveTab] = useState<"historical-data" | "bazaar-ai">("historical-data");

    return (
        <div className="w-full h-full flex flex-col px-4 bg-white">
            {/* Stock Indices Scroll - Always at top */}
           
            {/* Header Section */}
            <div className=" py-6 shrink-0">
                {/* Title and Create New Button */}
                <div className="flex items-center justify-between mb-4">
                    <h1 className="text-md sm:text-lg font-bold text-gray-900">Historical Data</h1>
                   
                </div>

                {/* Tabs */}
                <div className="flex items-center gap-6 border-b border-gray-200 relative">
                    {/* Screener Tab */}
                    <button
                        onClick={() => setActiveTab("historical-data")}
                        className="relative pb-2"
                    >
                        <span className={`text-sm font-medium transition-colors ${activeTab === "historical-data" ? "text-primary" : "text-gray-500"
                            }`}>
                            Screener
                        </span>
                        {activeTab === "historical-data" && (
                            <div className="absolute bottom-[-1.5px] left-0 right-0 h-0.5 bg-primary z-10" />
                        )}
                    </button>

                    {/* Bazaar AI Chatbot Tab */}
                    <button
                        onClick={() => setActiveTab("bazaar-ai")}
                        className="relative flex items-center gap-2 pb-2"
                    >
                        <BazaarAIIcon />
                        <span className={`text-sm font-medium transition-colors ${activeTab === "bazaar-ai" ? "text-primary" : "text-gray-500"
                            }`}>
                            Bazaar AI Chatbot
                        </span>
                        {activeTab === "bazaar-ai" && (
                            <div className="absolute -bottom-[3.5px] left-0 right-0 h-0.5 bg-primary z-10" />
                        )}
                    </button>
                </div>
            </div>

            {/* Content Area */}
            <div className="flex-1">
                {activeTab === "historical-data" && (
                    <div className="pb-4">
                        <ScreenerList showFilterButtons={true} />
                    </div>
                )}

                {activeTab === "bazaar-ai" && (
                    <div className="flex-1 min-h-[600px]">
                        <BazaarAIChatWrapper hideSidebar={true} />
                    </div>
                )}
            </div>

        </div>
    );
}