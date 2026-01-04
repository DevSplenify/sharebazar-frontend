"use client";

import React, { useState } from "react";
import StockTickerMarquee from "../Trading-View/Stocktickermarquee";
import TradersList from "./TradersList";
import TraderDetails from "./TraderDetails";

interface TradingHeaderProps {
  title?: string;
}

export default function CopyTradingHome({ title = "Copy Trading" }: TradingHeaderProps) {
  const [selectedTraderId, setSelectedTraderId] = useState<number>(1);

  return (
    <div className="w-full h-full flex flex-col">
      {/* Heading Section */}
      <div className="px-4 py-4 shrink-0">
        <h1 className="text-lg font-bold text-gray-900">{title}</h1>
      </div>

      {/* Content Area - Scrollable */}
      <div className="flex-1 overflow-y-auto px-4 pb-4 min-h-0">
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