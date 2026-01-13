"use client";

import React, { useState } from "react";
import StockTickerMarquee from "../Trading-View/Stocktickermarquee";
import TradersList from "./TradersList";
import TraderDetails from "./TraderDetails";
import PageHeader from "@components/Layout/PageHeader";

interface TradingHeaderProps {
  title?: string;
}

export default function CopyTradingHome({ title = "Copy Trading" }: TradingHeaderProps) {
  const [selectedTraderId, setSelectedTraderId] = useState<number>(1);

  return (
    <div className="w-full h-full flex flex-col px-6 py-4 overflow-y-auto">
      {/* Heading Section */}
      <PageHeader title={title} />

      {/* Content Area */}
      <div className="flex-1 min-h-0">
        {/* Stock Ticker Marquee */}
        <div className="shrink-0 mb-4">
          <StockTickerMarquee speed={25} pauseOnHover={true} />
        </div>

        {/* Two Column Layout */}
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Left Column - Traders List */}
          <div className="w-full lg:max-w-lg shrink-0">
            <TradersList
              selectedTraderId={selectedTraderId}
              onSelectTrader={setSelectedTraderId}
            />
          </div>

          {/* Right Column - Trader Details */}
          <div className="flex-1 min-w-0">
            <TraderDetails traderId={selectedTraderId} />
          </div>
        </div>
      </div>
    </div>
  );
}