"use client";

import React, { useState } from "react";
import StockNameList from "../Trading/Trading-View/StockOverview/StockNameList";
import StockDetails from "../Trading/Trading-View/StockOverview/StockDetails";
import BazaarAIChat from "@components/Bazar-Podcasts/BazaarAIChatModal";
export default function StockOverView() {
    const [selectedStockId, setSelectedStockId] = useState<string>("CNERGY");

    return (
        <div className="w-full h-full">
            {/* Desktop Layout: 3 columns side by side (lg and above = 1024px+) */}
            <div className="hidden lg:grid lg:grid-cols-12 lg:gap-4 lg:mb-4 lg:h-[calc(50%-8px)]">
                {/* Left - Stock Name List */}
                <div className="col-span-3 h-full">
                    <StockNameList
                        selectedStockId={selectedStockId}
                        onSelectStock={setSelectedStockId}
                    />
                </div>

                {/* Middle - Stock Details with Chart */}
                <div className="col-span-6 h-full">
                    <StockDetails />
                </div>
                {/* Right - Bazaar AI Chat */}
                <div className="col-span-3 h-full flex flex-col min-h-0">
                    <BazaarAIChat
                        isOpen={true}
                        onClose={() => { }}
                        podcast={null}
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
                    <StockNameList
                        selectedStockId={selectedStockId}
                        onSelectStock={setSelectedStockId}
                    />
                </div>

                {/* Stock Details */}
                <div className="w-full">
                    <StockDetails />
                </div>

                {/* Bazaar AI Chat */}
                <div className="w-full lg:flex-1 flex flex-col min-h-0">
                    <BazaarAIChat
                        isOpen={true}
                        onClose={() => { }}
                        podcast={null}
                        inline={true}
                        placeholder="Summarize Today's Top Advancers"
                        noFooterBackground={true}
                    />
                </div>
            </div>
        </div>
    );
}
