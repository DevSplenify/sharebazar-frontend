"use client";

import React, { useState } from "react";
import Stocks from "./Stocks";
import BazaarAIChatWrapper from "@components/Ai-Chat/BazaarAIChatWrapper";
import FundaMentalAnalysis from "./FundaMentalAnalysis";

export default function BazarResearchHome() {
    const [activeTab, setActiveTab] = useState<"stock-analyzer" | "smart-research" | "bazaar-fundamental-analysis">("stock-analyzer");

    return (
        <div className="w-full h-full flex flex-col bg-white">
            {/* Header Section */}
            <div className="px-4 sm:px-6 py-4 shrink-0">
                {/* Title */}
                <h1 className="text-md sm:text-lg font-bold text-gray-900 mb-4">Bazaar Research</h1>

                {/* Tabs */}
                <div className="flex items-center gap-6 border-b border-gray-200 relative">
                    {/* Stock Analyzer Tab */}
                    <button
                        onClick={() => setActiveTab("stock-analyzer")}
                        className="relative pb-2"
                    >
                        <span className={`text-sm font-medium transition-colors ${
                            activeTab === "stock-analyzer" ? "text-primary" : "text-gray-500"
                        }`}>
                            Stock Analyzer
                        </span>
                        {activeTab === "stock-analyzer" && (
                            <div className="absolute bottom-[-1.5px] left-0 right-0 h-0.5 bg-primary z-10" />
                        )}
                    </button>

                    {/* Smart Research Tab */}
                    <button
                        onClick={() => setActiveTab("smart-research")}
                        className="relative pb-2"
                    >
                        <span className={`text-sm font-medium transition-colors ${
                            activeTab === "smart-research" ? "text-primary" : "text-gray-500"
                        }`}>
                            Smart Research
                        </span>
                        {activeTab === "smart-research" && (
                            <div className="absolute bottom-[-1.5px] left-0 right-0 h-0.5 bg-primary z-10" />
                        )}
                    </button>

                    {/* Bazaar Fundamental Analysis Tab */}
                    <button
                        onClick={() => setActiveTab("bazaar-fundamental-analysis")}
                        className="relative pb-2"
                    >
                        <span className={`text-sm font-medium transition-colors ${
                            activeTab === "bazaar-fundamental-analysis" ? "text-primary" : "text-gray-500"
                        }`}>
                            Bazaar Fundamental Analysis
                        </span>
                        {activeTab === "bazaar-fundamental-analysis" && (
                            <div className="absolute bottom-[-1.5px] left-0 right-0 h-0.5 bg-primary z-10" />
                        )}
                    </button>
                </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto">
                {activeTab === "stock-analyzer" && (
                    <div className="p-4 sm:p-6">
                        <Stocks />
                    </div>
                )}

                {activeTab === "smart-research" && (
                    <div>
                        {/* Smart Research content will go here */}
                        <BazaarAIChatWrapper 
                        hideSidebar={true}
                        />
                    </div>
                )}

                {activeTab === "bazaar-fundamental-analysis" && (
                    <div className="w-full h-full">
                        <FundaMentalAnalysis />
                    </div>
                )}
            </div>
        </div>
    );
}

