"use client";

import React, { useState } from 'react';
import ChallengeCard from './ChallengeCard';
import PageHeader from "@components/Layout/PageHeader";
import { HeaderIcon } from './Icons';
function CompetitionsHome() {
    const [activeTab, setActiveTab] = useState<"ready-to-join" | "joined">("ready-to-join");
    
    return (
        <div className="w-full min-h-full flex flex-col bg-white overflow-auto px-6 py-4">
        {/* Header Section */}
        <PageHeader title="Competitions">
            {/* Banner SVG */}
            <div className="w-full overflow-hidden rounded-lg mt-4">
                <HeaderIcon />
            </div>
        </PageHeader>
    
        {/* Tab Switcher */}
        <div className="w-full rounded-lg border border-gray-200 p-4">
            <h2 className="text-md sm:text-lg font-bold text-gray-900 mb-4">Challenges</h2>
    
            <div className="flex items-center gap-6 border-b border-gray-200 relative">
                {/* Ready to Join Tab */}
                <button
                    onClick={() => setActiveTab("ready-to-join")}
                    className="relative pb-2"
                >
                    <span className={`text-sm font-medium transition-colors ${activeTab === "ready-to-join" ? "text-primary" : "text-gray-500"
                        }`}>
                        Ready to Join
                    </span>
                    {activeTab === "ready-to-join" && (
                        <div className="absolute bottom-[-1.5px] left-0 right-0 h-0.5 bg-primary z-10" />
                    )}
                </button>
    
                {/* Joined Tab */}
                <button
                    onClick={() => setActiveTab("joined")}
                    className="relative pb-2"
                >
                    <span className={`text-sm font-medium transition-colors ${activeTab === "joined" ? "text-primary" : "text-gray-500"
                        }`}>
                        Joined
                    </span>
                    {activeTab === "joined" && (
                        <div className="absolute bottom-[-1.5px] left-0 right-0 h-0.5 bg-primary z-10" />
                    )}
                </button>
            </div>
            <div className="pt-4">
                {activeTab === "ready-to-join" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Sample challenge cards - replace with actual data */}
                        {[1, 2, 3, 4].map((item) => {
                            const endDate = new Date();
                            endDate.setHours(endDate.getHours() + 5);
                            endDate.setMinutes(endDate.getMinutes() + 3);
                            endDate.setSeconds(endDate.getSeconds() + 2);
    
                            return (
                                <ChallengeCard
                                    key={item}
                                    title="September 2025 Monthly Challenge"
                                    endDate={endDate}
                                />
                            );
                        })}
                    </div>
                )}
    
                {activeTab === "joined" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Sample challenge cards - replace with actual data */}
                        {[1, 2, 3, 4].map((item) => {
                            const endDate = new Date();
                            endDate.setHours(endDate.getHours() + 5);
                            endDate.setMinutes(endDate.getMinutes() + 3);
                            endDate.setSeconds(endDate.getSeconds() + 2);

                            return (
                                <ChallengeCard
                                    key={item}
                                    title="September 2025 Monthly Challenge"
                                    endDate={endDate}
                                    hideTimer={true}
                                    buttonText="View"
                                />
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    </div>
    );
}

export default CompetitionsHome