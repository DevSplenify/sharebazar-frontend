"use client";

import React, { useState } from "react";
import Stocks from "./Stocks";
import BazaarAIChatWrapper from "@components/Ai-Chat/BazaarAIChatWrapper";
import FundaMentalAnalysis from "./FundaMentalAnalysis";
import PageHeader from "@components/Layout/PageHeader";

export default function BazarResearchHome() {
    const [activeTab, setActiveTab] = useState<"stock-analyzer" | "smart-research" | "bazaar-fundamental-analysis">("stock-analyzer");

    return (
        <div className="w-full h-screen bg-white flex flex-col px-6 py-4">
            <div className="max-w-auto mx-auto w-full h-full flex flex-col">
                {/* Header Section */}
                <PageHeader title="Bazaar Research">
                    {/* Tabs */}
                    <div className="flex items-center gap-6 border-b border-gray-200 relative mt-6">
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
                </PageHeader>

                {/* Content Area - same structure as Bazar-Announcements */}
                <div className="flex-1 min-h-0 ">
                    {activeTab === "stock-analyzer" && (
                        <div className="w-full h-full">
                            <Stocks />
                        </div>
                    )}

                    {activeTab === "smart-research" && (
                        <div className="w-full h-full">
                            <BazaarAIChatWrapper hideSidebar={true} />
                        </div>
                    )}

                    {activeTab === "bazaar-fundamental-analysis" && (
                        <div className="w-full h-full">
                            <FundaMentalAnalysis />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

