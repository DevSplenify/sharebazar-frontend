"use client";

import React, { useState, memo } from "react";
import { useRouter } from "next/navigation";
import AdvancedTradingViewChart from "./SuperChart";
import ChartToolbar from "./ChartToolbar";
import ChartSidebar from "./ChartSidebar";
import OrderPanel from "./OrderPanel";
import ChartBottomBar from "./ChartBottomBar";
import AccountStatsData from "./AccountStatsData";
import TradingTabs from "./TradingTabs";
import BazaarAIChatWrapper from "@components/Ai-Chat/BazaarAIChatWrapper";
// Back Arrow Icon
const BackArrowIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9.56945 18.8191C9.37945 18.8191 9.18945 18.7491 9.03945 18.5991L2.96945 12.5291C2.67945 12.2391 2.67945 11.7591 2.96945 11.4691L9.03945 5.39914C9.32945 5.10914 9.80945 5.10914 10.0995 5.39914C10.3895 5.68914 10.3895 6.16914 10.0995 6.45914L4.55945 11.9991L10.0995 17.5391C10.3895 17.8291 10.3895 18.3091 10.0995 18.5991C9.95945 18.7491 9.75945 18.8191 9.56945 18.8191Z" fill="#010409"/>
        <path d="M20.4999 12.75H3.66992C3.25992 12.75 2.91992 12.41 2.91992 12C2.91992 11.59 3.25992 11.25 3.66992 11.25H20.4999C20.9099 11.25 21.2499 11.59 21.2499 12C21.2499 12.41 20.9099 12.75 20.4999 12.75Z" fill="#010409"/>
    </svg>
);

// Bazaar AI Chatbot Icon (Star with lightning)
const BazaarAIIcon = () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7.11088 15.5174C6.73588 15.5174 6.47338 15.3899 6.31588 15.2699C6.01588 15.0524 5.55088 14.4899 5.84338 13.2299L6.27086 11.3849C6.30836 11.2274 6.22587 10.9424 6.11337 10.8224L4.62087 9.32993C3.83337 8.54243 3.90087 7.85992 4.00587 7.52242C4.11087 7.18492 4.45587 6.59242 5.55087 6.40492L7.46338 6.08992C7.60588 6.06742 7.83837 5.89493 7.89837 5.76743L8.95587 3.65242C9.46587 2.63242 10.1409 2.48242 10.5009 2.48242C10.8609 2.48242 11.5359 2.63242 12.0459 3.65242L13.1034 5.76743C13.1709 5.89493 13.3959 6.06742 13.5384 6.08992L15.4509 6.40492C16.5459 6.58492 16.8909 7.18492 16.9959 7.52242C17.1009 7.85992 17.1684 8.54243 16.3809 9.32993L14.8884 10.8224C14.7759 10.9349 14.6934 11.2274 14.7309 11.3849L15.1584 13.2299C15.4509 14.4974 14.9859 15.0524 14.6859 15.2699C14.3859 15.4874 13.7184 15.7649 12.5934 15.0974L10.8009 14.0324C10.6509 13.9424 10.3359 13.9424 10.1859 14.0324L8.39337 15.0974C7.87587 15.4124 7.44088 15.5174 7.11088 15.5174ZM10.5009 3.60742C10.3809 3.60742 10.1634 3.74992 9.96087 4.15492L8.90337 6.26992C8.67837 6.72742 8.14587 7.11743 7.64337 7.19993L5.73088 7.51493C5.30338 7.58993 5.10838 7.74743 5.07088 7.86743C5.03338 7.98743 5.10087 8.22743 5.40837 8.53493L6.90088 10.0274C7.28338 10.4099 7.48588 11.1074 7.36588 11.6324L6.93837 13.4774C6.81087 14.0099 6.89336 14.2949 6.97586 14.3624C7.05836 14.4224 7.35837 14.4149 7.82337 14.1299L9.62336 13.0649C10.1259 12.7649 10.8834 12.7649 11.3784 13.0649L13.1709 14.1299C13.6434 14.4074 13.9434 14.4224 14.0259 14.3624C14.1084 14.3024 14.1909 14.0174 14.0634 13.4774L13.6359 11.6324C13.5159 11.0999 13.7109 10.4099 14.1009 10.0274L15.5934 8.53493C15.9009 8.22743 15.9684 7.97993 15.9309 7.86743C15.8934 7.75493 15.6984 7.58993 15.2709 7.51493L13.3584 7.19993C12.8559 7.11743 12.3234 6.72742 12.0984 6.26992L11.0409 4.15492C10.8384 3.74992 10.6209 3.60742 10.5009 3.60742Z" fill="#5F6368"/>
        <path d="M6 4.3125H1.5C1.1925 4.3125 0.9375 4.0575 0.9375 3.75C0.9375 3.4425 1.1925 3.1875 1.5 3.1875H6C6.3075 3.1875 6.5625 3.4425 6.5625 3.75C6.5625 4.0575 6.3075 4.3125 6 4.3125Z" fill="#5F6368"/>
        <path d="M3.75 14.8125H1.5C1.1925 14.8125 0.9375 14.5575 0.9375 14.25C0.9375 13.9425 1.1925 13.6875 1.5 13.6875H3.75C4.0575 13.6875 4.3125 13.9425 4.3125 14.25C4.3125 14.5575 4.0575 14.8125 3.75 14.8125Z" fill="#5F6368"/>
        <path d="M2.25 9.5625H1.5C1.1925 9.5625 0.9375 9.3075 0.9375 9C0.9375 8.6925 1.1925 8.4375 1.5 8.4375H2.25C2.5575 8.4375 2.8125 8.6925 2.8125 9C2.8125 9.3075 2.5575 9.5625 2.25 9.5625Z" fill="#5F6368"/>
    </svg>
);

interface SuperChartViewProps {
    symbol?: string;
}

function SuperChartView({ symbol = "CNERGY" }: SuperChartViewProps) {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<"super-chart" | "bazaar-ai">("super-chart");
    const [activeSidebarIcon, setActiveSidebarIcon] = useState("chart");

    return (
        <div className="w-full h-full flex flex-col bg-white px-6 py-4 overflow-y-auto">
            {/* Header Section */}
            <div className="mb-4 shrink-0">
                {/* Top Row - Back Arrow and Title */}
                <div className="flex items-center gap-3 mb-4">
                    <button
                        onClick={() => router.back()}
                        className="p-1 hover:bg-gray-100 rounded transition-colors cursor-pointer"
                    >
                        <BackArrowIcon />
                    </button>
                    <h1 className="text-lg sm:text-xl font-bold text-gray-900">Super Chart</h1>
                </div>

                {/* Tabs */}
                <div className="flex items-center gap-6 border-b border-gray-200 relative">
                {/* Super Chart Tab */}
                <button
                    onClick={() => setActiveTab("super-chart")}
                    className="relative pb-2"
                >
                    <span className={`text-sm font-medium transition-colors ${
                        activeTab === "super-chart" ? "text-primary" : "text-gray-500"
                    }`}>
                        Super Chart
                    </span>
                    {activeTab === "super-chart" && (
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

            {/* Main Content Area */}
            <div className="flex-1">
            {activeTab === "super-chart" && (
                <>
                <div className="flex-1 flex flex-col lg:flex-row gap-4 lg:gap-6 min-h-[600px]">
                    {/* Chart Section - Full width on mobile, 60% on desktop */}
                    <div className="flex-1 lg:flex-6 min-w-0 flex flex-col min-h-[400px] lg:min-h-[600px] overflow-visible">
                        {/* Chart Toolbar (Left & Center) - Above chart, not overlaying */}
                        <div className="shrink-0">
                            <ChartToolbar symbol={symbol} showRightSection={false} />
                        </div>
                        
                        {/* Chart Area with Sidebar */}
                        <div className="flex-1 flex min-h-0 overflow-visible">
                            {/* Chart Sidebar - Left of chart, not overlaying */}
                            <div className="hidden lg:block w-12  shrink-0">
                                <ChartSidebar
                                    activeIcon={activeSidebarIcon}
                                    onIconClick={setActiveSidebarIcon}
                                />
                            </div>
                            
                            {/* Mobile Sidebar - Below toolbar */}
                            <div className="lg:hidden w-full h-12  shrink-0">
                                <ChartSidebar
                                    activeIcon={activeSidebarIcon}
                                    onIconClick={setActiveSidebarIcon}
                                />
                            </div>
                            
                            {/* Chart Content - Full remaining space */}
                            <div className="flex-1 relative min-h-[400px] lg:min-h-[600px] overflow-hidden flex flex-col">
                                <div className="flex-1 min-h-0">
                                    <AdvancedTradingViewChart symbol={symbol} theme="Light" />
                                </div>
                                <div className="shrink-0">
                                    <ChartBottomBar />
                                </div>
                            </div>
                            
                        </div>
                    </div>

                    {/* Right Order Panel - Full width on mobile, 40% on desktop */}
                    <div className="w-full lg:flex-2 min-w-0 lg:max-w-md shrink-0 flex flex-col bg-white overflow-hidden">
                        {/* Right Toolbar Section - Above Order Panel, not overlaying */}
                        <div className="shrink-0">
                            <ChartToolbar symbol={symbol} showLeftCenter={false} />
                        </div>
                        
                        {/* Order Panel Content */}
                        <div className="flex-1 min-h-0 overflow-hidden ">
                            <OrderPanel symbol={symbol} />
                        </div>
                    </div>
                </div>
                <div className="w-full mt-4 relative z-10">
                    <AccountStatsData />
                </div>
                <div className="w-full mt-4 relative z-10">
                    <TradingTabs />
                </div>
                </>
                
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

export default memo(SuperChartView);