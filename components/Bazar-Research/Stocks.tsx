"use client";

import React, { useState } from "react";
import StocksNames from "./StocksNames";
import StockDetails from "../Trading/Trading-View/StockOverview/StockDetails";
import SearchAnnouncementsModal from "@components/Bazar-Announcements/SearchAnnouncementsModal";
import CompanyProfile from "@components/DashBoard/ViewStockDetails/Tabs/StockDetailsContent/CompanyProfile";
import Financials from "@components/DashBoard/ViewStockDetails/Tabs/StockDetailsContent/Financials";
import News from "@components/Trading/Trading-View/StockOverview/News";

export default function Stocks() {
    const [selectedStockId, setSelectedStockId] = useState<string>("CNERGY");
    const [activeTab, setActiveTab] = useState<"overview" | "financials" | "news">("overview");

    return (
        <div className="w-full h-full">
            {/* Desktop Layout: 3 columns side by side (lg and above = 1024px+) */}
            <div className="hidden lg:grid lg:grid-cols-12 lg:gap-4 lg:mb-4 lg:h-[calc(50%-8px)]">
                {/* Left - Stock Name List */}
                <div className="col-span-3 h-full">
                    <StocksNames
                        selectedStockId={selectedStockId}
                        onSelectStock={setSelectedStockId}
                    />
                </div>

                {/* Middle - Stock Details with Chart */}
                <div className="col-span-6 h-full">
                    <StockDetails />
                </div>
                {/* Right - Search Announcements Modal */}
                <div className="col-span-3 h-full flex flex-col min-h-0">
                    <SearchAnnouncementsModal
                        isOpen={true}
                        onClose={() => { }}
                        inline={true}
                        placeholder="Summarize Today's Top Advancers"
                        noFooterBackground={true}
                    />
                </div>

            </div>

            {/* Mobile/Tablet Layout: Components in separate rows (below lg = below 1024px) */}
            <div className="lg:hidden space-y-4">
                {/* Stock Name List */}
                <div className="w-full">
                    <StocksNames
                        selectedStockId={selectedStockId}
                        onSelectStock={setSelectedStockId}
                    />
                </div>

                {/* Stock Details */}
                <div className="w-full">
                    <StockDetails />
                </div>

                {/* Search Announcements Modal */}
                <div className="w-full lg:flex-1 flex flex-col min-h-0">
                    <SearchAnnouncementsModal
                        isOpen={true}
                        onClose={() => { }}
                        inline={true}
                        placeholder="Summarize Today's Top Advancers"
                        noFooterBackground={true}
                    />
                </div>
            </div>
            <div className="w-full h-full">
                <div className="w-full h-full border border-gray-200 rounded-lg p-4">
                    {/* Tab Buttons */}
                    <div className="flex items-center gap-3 mb-4">
                        <button
                            onClick={() => setActiveTab("overview")}
                            className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === "overview"
                                    ? "bg-[#069B7E] text-white"
                                    : "bg-white border border-gray-200 text-gray-900 hover:bg-gray-50"
                                }`}
                        >
                            Overview
                        </button>
                        <button
                            onClick={() => setActiveTab("financials")}
                            className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === "financials"
                                    ? "bg-[#069B7E] text-white"
                                    : "bg-white border border-gray-200 text-gray-900 hover:bg-gray-50"
                                }`}
                        >
                            Financials
                        </button>
                        <button
                            onClick={() => setActiveTab("news")}
                            className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === "news"
                                    ? "bg-[#069B7E] text-white"
                                    : "bg-white border border-gray-200 text-gray-900 hover:bg-gray-50"
                                }`}
                        >
                            News
                        </button>
                    </div>

                    {/* Tab Content */}
                    {activeTab === "overview" && (
                        <CompanyProfile title="Overview" />
                    )}
                    {activeTab === "financials" && (
                        <div>
                            {/* Financials content will go here */}
                        </div>
                    )}
                    {activeTab === "news" && (
                        <div>
                            {/* News content will go here */}
                        </div>
                    )}
                </div>

                <div className="w-full h-full mt-4">

                    <Financials />
                </div>
                <div className="w-full h-full mt-4">   
                     <News />
                 </div>

            </div>
        </div>
    );
}
