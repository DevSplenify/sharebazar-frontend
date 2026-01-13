"use client";

import React from "react";
import StockTickerMarquee from "./Stocktickermarquee";
import StockIndicesScroll from "./Stockindicesscroll";
import PortfolioOverview from "./PortFolioOverview/PortfolioOverview";
import StockOverview from "./StockOverview/StockOverview";
import PageHeader from "@components/Layout/PageHeader";

interface TradingHeaderProps {
  title?: string;
}

export default function TradingViewHome({ title = "Trading" }: TradingHeaderProps) {
  return (
    <div className="w-full h-full flex flex-col px-6 py-4 overflow-y-auto">
      {/* Heading Section */}
      <PageHeader title={title} />
      
      {/* Content Area */}
      <div className="flex-1">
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
