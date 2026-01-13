"use client";

import React, { useState } from "react";
import BazaarAIChatWrapper from "@components/Ai-Chat/BazaarAIChatWrapper";
import WatchlistCard from "./WatchlistCard";
import AddNewWatchlistModal from "./AddNewWatchlistModal";
import { BazaarAIIcon } from "./Icons";
import { sampleWatchlists } from "./data";
import PageHeader from "@components/Layout/PageHeader";

export default function WatchList() {
    const [activeTab, setActiveTab] = useState<"watchlist" | "bazaar-ai">("watchlist");
    const [expandedWatchlists, setExpandedWatchlists] = useState<string[]>([sampleWatchlists[0].id]);
    const [isAddNewModalOpen, setIsAddNewModalOpen] = useState(false);

    const toggleWatchlist = (id: string) => {
        setExpandedWatchlists(prev =>
            prev.includes(id) ? prev.filter(w => w !== id) : [...prev, id]
        );
    };

    const handleEdit = (id: string) => {
        // Handle edit logic
        console.log("Edit watchlist:", id);
    };

    const handleDelete = (id: string) => {
        // Handle delete logic
        console.log("Delete watchlist:", id);
    };

    return (
        <div className="w-full h-full flex flex-col bg-white px-6 py-4 overflow-y-auto">
            {/* Header Section */}
            <div className="mb-4 shrink-0">
                {/* Top Row - Title and Add New Button */}
                <div className="flex items-center justify-between mb-4">
                    <h1 className="text-lg sm:text-xl font-bold text-gray-900">Watchlist</h1>
                    {activeTab === "watchlist" && (
                        <button 
                            onClick={() => setIsAddNewModalOpen(true)}
                            className="bg-primary text-white px-6 py-3 rounded-full text-xs font-medium hover:bg-primary/90 transition-colors cursor-pointer"
                        >
                            Add New
                        </button>
                    )}
                </div>

                {/* Tabs */}
                <div className="flex items-center gap-6 border-b border-gray-200 relative">
                    {/* Watchlist Tab */}
                    <button
                        onClick={() => setActiveTab("watchlist")}
                        className="relative pb-2"
                    >
                        <span className={`text-sm font-medium transition-colors ${
                            activeTab === "watchlist" ? "text-primary" : "text-gray-500"
                        }`}>
                            Watchlist
                        </span>
                        {activeTab === "watchlist" && (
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
            <div className="flex-1">
                {activeTab === "watchlist" && (
                    <div className="space-y-4">
                        {sampleWatchlists.map((watchlist) => (
                            <WatchlistCard
                                key={watchlist.id}
                                watchlist={watchlist}
                                isExpanded={expandedWatchlists.includes(watchlist.id)}
                                onToggleExpand={() => toggleWatchlist(watchlist.id)}
                                onEdit={() => handleEdit(watchlist.id)}
                                onDelete={() => handleDelete(watchlist.id)}
                            />
                        ))}
                    </div>
                )}

                {activeTab === "bazaar-ai" && (
                    <div className="flex-1 min-h-[600px]">
                        <BazaarAIChatWrapper hideSidebar={true} />
                    </div>
                )}
            </div>

            {/* Add New Watchlist Modal */}
            <AddNewWatchlistModal
                isOpen={isAddNewModalOpen}
                onClose={() => setIsAddNewModalOpen(false)}
            />
        </div>
    );
}

