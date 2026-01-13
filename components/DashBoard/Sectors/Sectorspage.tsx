"use client";

import React, { useState } from "react";
import BazaarAIChatWrapper from "@components/Ai-Chat/BazaarAIChatWrapper";
import TopSectorsChart from "./TopSectorsChart";
import MarketPerformers from "./MarketPerformers";
import SectorsTable from "./Sectorstable";
import { BazaarAIIcon } from "../GainersAndDecliners/Icons";

export default function SectorsPage() {
  const [activeTab, setActiveTab] = useState<"sectors" | "bazaar-ai">("sectors");
  const [chartPeriod, setChartPeriod] = useState("4 Weeks");
  const [performersPeriod, setPerformersPeriod] = useState("4 Weeks");

  return (
    <div className="w-full h-full flex flex-col bg-white px-6 py-4 overflow-y-auto">
      <div className="max-w-[1400px] mx-auto w-full flex flex-col">
        {/* Header Section */}
        <div className="mb-4 shrink-0">
          {/* Title */}
          <h1 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">Sectors</h1>

          {/* Tabs */}
          <div className="flex items-center gap-6 border-b border-gray-200 relative">
          {/* Sectors Tab */}
          <button
            onClick={() => setActiveTab("sectors")}
            className="relative pb-2"
          >
            <span className={`text-sm font-medium transition-colors ${
              activeTab === "sectors" ? "text-primary" : "text-gray-500"
            }`}>
              Sectors
            </span>
            {activeTab === "sectors" && (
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
        {activeTab === "sectors" && (
          <>
            {/* Top Section - Chart and Market Performers */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 mb-6">
              {/* Left - Top Sectors Chart */}
              <TopSectorsChart
                selectedPeriod={chartPeriod}
                onPeriodChange={setChartPeriod}
              />

              {/* Right - Market Performers */}
              <MarketPerformers
                selectedPeriod={performersPeriod}
                onPeriodChange={setPerformersPeriod}
              />
            </div>

            {/* Bottom Section - All Sectors Table */}
            <SectorsTable />
          </>
        )}

        {activeTab === "bazaar-ai" && (
          <div className="flex-1 min-h-[600px]">
            <BazaarAIChatWrapper hideSidebar={true} />
          </div>
        )}
        </div>
      </div>
    </div>
  );
}