"use client";

import { useState } from "react";
import SuperCharts from "./SuperCharts/Home";
import CompanyResultPage from "./CompanyResults/Home";
import PortfolioOverviewPage from "./AIPortfolio/Home";
import DailyAIMarketPage from "./DailyAIMarket/Home";
import SmartAlerts from "./SmartAlerts/Home";
const menuItems = [
    { id: "super-charts", label: "Super Charts" },
    { id: "super-charts-2", label: "Company Results" },
    { id: "ai-portfolio", label: "AI Portfolio Insights" },
    { id: "daily-ai", label: "Daily AI Market Roundup" },
    { id: "smart-alerts", label: "Smart Alerts" },
];

interface ToolKitProps { isDark?: boolean; }

export default function ToolKit({ isDark = false }: ToolKitProps) {
    const [active, setActive] = useState("super-charts");

    return (
        <section className="relative z-10 px-4 md:px-6 lg:px-10 xl:px-16 pt-8 md:pt-16 pb-20">
            {/* Heading */}
            <div className="text-center mb-14">
                <h2 className={`text-[26px] md:text-4xl lg:text-[44px] font-bold leading-tight ${isDark ? "text-white" : "text-[#0F0F0F]"}`}>
                    <span className="block">Your Complete Toolkit</span>
                    <span className="block px-8 md:px-8">For Market Success</span>
                </h2>
                <p className={`mt-4 text-sm md:text-base leading-relaxed mx-auto max-w-2xl ${isDark ? "text-[#A0A0A0]" : "text-[#555555]"}`}>
                    From super charts to portfolio insights, Share Bazaar gives you the features you need to<br className="hidden md:block" />
                    stay ahead of the market.
                </p>
            </div>

            {/* Nav menu */}
            <nav className="mb-8 max-w-7xl mx-auto w-full">
                <ul className="space-y-1">
                    {menuItems.map((item) => (
                        <li key={item.id}>
                            <button
                                onClick={() => { setActive(item.id); document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth", block: "start" }); }}
                                className={`flex items-center gap-2 w-full text-left px-0 py-1 text-sm transition-colors ${
                                    active === item.id
                                        ? isDark ? "text-white font-medium" : "text-[#0F0F0F] font-medium"
                                        : isDark ? "text-[#555]" : "text-[#AAAAAA]"
                                }`}
                            >
                                {active === item.id && (
                                    <svg width="12" height="12" viewBox="0 0 8 10" fill="none" className="shrink-0">
                                        <path d="M1 1L7 5L1 9V1Z" fill={isDark ? "white" : "#0F0F0F"}/>
                                    </svg>
                                )}
                                {active !== item.id && <span className="w-2 shrink-0" />}
                                {item.label}
                            </button>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* Content — all sections stacked, nav scrolls to them */}
            <div className="w-full max-w-7xl mx-auto flex flex-col gap-12">
                <div id="super-charts"><SuperCharts isDark={isDark} /></div>
                <div id="super-charts-2"><CompanyResultPage isDark={isDark} /></div>
                <div id="ai-portfolio" ><PortfolioOverviewPage isDark={isDark} /></div>
                <div id="daily-ai"><DailyAIMarketPage isDark={isDark} /></div>
                <div id="smart-alerts" ><SmartAlerts isDark={isDark} /></div>
            </div>
        </section>
    );
}
