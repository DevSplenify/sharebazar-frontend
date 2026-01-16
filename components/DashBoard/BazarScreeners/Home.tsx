"use client";

import React, { useState } from "react";
import BazaarAIChatWrapper from "@components/Ai-Chat/BazaarAIChatWrapper";
import StockIndicesScroll from '../../Trading/Trading-View/Stockindicesscroll';
import { BazaarAIIcon } from "../GainersAndDecliners/Icons";
import ScreenerList from "./ScreenerList";
import CreateNewScreenerModal from "./CreateNewScreenerModal";
import PageHeader from "@components/Layout/PageHeader";

export default function Home() {
    const [activeTab, setActiveTab] = useState<"screener" | "bazaar-ai">("screener");
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    return (
        <div className="w-full h-full flex flex-col bg-white px-6 py-4 overflow-y-auto">
            {/* Stock Indices Scroll - Always at top */}
            <div className="shrink-0">
                <StockIndicesScroll />
            </div>

            {/* Header Section */}
            <PageHeader title="Bazaar Screener" className="py-6">
                {/* Title and Create New Button */}
                <div className="flex items-center justify-between mb-4 -mt-8 min-h-[40px]">
                    {activeTab === "screener" ? (
                        <button
                            onClick={() => setIsCreateModalOpen(true)}
                            className="bg-primary text-white px-6 py-3 rounded-full text-xs font-medium hover:bg-primary/90 transition-colors cursor-pointer ml-auto"
                        >
                            Create New
                        </button>
                    ) : (
                        <div className="ml-auto"></div>
                    )}
                </div>

                {/* Tabs */}
                <div className="flex items-center gap-6 border-b border-gray-200 relative">
                    {/* Screener Tab */}
                    <button
                        onClick={() => setActiveTab("screener")}
                        className="relative pb-2"
                    >
                        <span className={`text-sm font-medium transition-colors ${activeTab === "screener" ? "text-primary" : "text-gray-500"
                            }`}>
                            Screener
                        </span>
                        {activeTab === "screener" && (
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
            </PageHeader>

            {/* Content Area */}
            <div className="flex-1">
                {activeTab === "screener" && (
                    <div className="pb-4">
                        <ScreenerList />
                    </div>
                )}

                {activeTab === "bazaar-ai" && (
                    <div className="flex-1 min-h-[600px]">
                        <BazaarAIChatWrapper hideSidebar={true} />
                    </div>
                )}
            </div>

            {/* Create New Screener Modal */}
            <CreateNewScreenerModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
            />
        </div>
    );
}