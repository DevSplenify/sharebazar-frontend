"use client";

import React, { useState } from "react";
import BazaarAIChatWrapper from "@components/Ai-Chat/BazaarAIChatWrapper";
import StockTable from "./StockTable";
import { BazaarAIIcon } from "./Icons";
import { sampleGainers, sampleDecliners } from "./data";

export default function GainersAndDecliners() {
    const [activeTab, setActiveTab] = useState<"gainers-decliners" | "bazaar-ai">("gainers-decliners");

    return (
        <div className="w-full h-full flex flex-col bg-white">
            {/* Header Section */}
            <div className="px-4 sm:px-6 py-4 shrink-0">
                {/* Title */}
                <h1 className="text-md sm:text-lg font-bold text-gray-900 mb-4">Top Gainers & Decliners</h1>

                {/* Tabs */}
                <div className="flex items-center gap-6 border-b border-gray-200 relative">
                    {/* Top Gainers & Decliners Tab */}
                    <button
                        onClick={() => setActiveTab("gainers-decliners")}
                        className="relative pb-2"
                    >
                        <span className={`text-sm font-medium transition-colors ${
                            activeTab === "gainers-decliners" ? "text-primary" : "text-gray-500"
                        }`}>
                            Top Gainers & Decliners
                        </span>
                        {activeTab === "gainers-decliners" && (
                            <div className="absolute bottom-[-1.5px] left-0 right-0 h-0.5 bg-primary z-10" />
                        )}
                    </button>

                    {/* Bazaar AI Chatbot Tab */}
                    <button
                        onClick={() => setActiveTab("bazaar-ai")}
                        className="relative flex items-center gap-2 pb-2"
                    >
                        <BazaarAIIcon />
                        <span className={`text-sm font-medium transition-colors ${
                            activeTab === "bazaar-ai" ? "text-primary" : "text-gray-500"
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
            <div className="flex-1 overflow-y-auto">
                {activeTab === "gainers-decliners" && (
                    <div className="p-4 sm:p-6">
                        {/* 2 Column Layout - Responsive */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
                            {/* Top Gainers */}
                            <div className="w-full">
                                <StockTable title="Top Gainers" data={sampleGainers} isGainer={true} />
                            </div>

                            {/* Top Decliners */}
                            <div className="w-full">
                                <StockTable title="Top Decliners" data={sampleDecliners} isGainer={false} />
                            </div>
                        </div>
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
