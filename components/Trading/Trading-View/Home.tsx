"use client";

import React from "react";
import StockTickerMarquee from "./Stocktickermarquee";
import StockIndicesScroll from "./Stockindicesscroll";
import PortfolioOverview from "./PortFolioOverview/PortfolioOverview";
import StockOverview from "./StockOverview/StockOverview";

interface TradingHeaderProps {
  title?: string;
}

export default function TradingViewHome({ title = "Trading" }: TradingHeaderProps) {
  return (
    <div className="w-full h-full flex flex-col ">
      {/* Heading Section */}
      <div className="px-4 py-4 shrink-0">
        <h1 className="text-lg font-bold text-gray-900">{title}</h1>
      </div>
      
      {/* Content Area - Scrollable */}
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        {/* Stock Ticker Marquee */}
        <div className="shrink-0">
          <StockTickerMarquee speed={25} pauseOnHover={true} />
        </div>
        
        <div className="w-full mt-4 shrink-0">
          <StockIndicesScroll />
        </div>
        
        {/* Portfolio Overview - Takes available height */}
        <div className="w-full mt-4 flex-1">
          <PortfolioOverview />
        </div>
        
        {/* Stock Overview */}
        <div className="w-full mt-4 shrink-0">
          <StockOverview />
        </div>
      </div>
    </div>
  );
}
