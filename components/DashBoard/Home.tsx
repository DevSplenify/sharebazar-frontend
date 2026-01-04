"use client";

import React from "react";
import StockTickerMarquee from "../Trading/Trading-View/Stocktickermarquee";
import StockIndicesScroll from "../Trading/Trading-View/Stockindicesscroll";
import StockOverView from "@components/DashBoard/StockOverView";
import WatchList from "@components/Trading/Trading-View/StockOverview/WatchList";
import Portfolios from "@components/DashBoard/Portfolios";
import MarketCap from "@components/DashBoard/MarketCap";
import TrendingTopics from "@components/DashBoard/TrendingTopics";
import Warning from "@components/DashBoard/Warning";
import LiveMarketTable from "@components/DashBoard/LiveMarketTable";
interface TradingHeaderProps {
    title?: string;
}

export default function DashboardHome({ title = "Dashboard" }: TradingHeaderProps) {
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
                <div className="w-full mt-4 shrink-0">
                    <StockOverView />
                </div>
                {/* Portfolios and Watchlist Side by Side */}
                <div className="w-full mt-4 shrink-0 grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div className="w-full">
                        <Portfolios />
                    </div>
                    <div className="w-full">
                        <WatchList />
                    </div>
                    </div>

                    {/* Market Map and Trending Topics Side by Side */}
                    <div className="w-full mt-4 shrink-0 grid grid-cols-1 lg:grid-cols-2 gap-4">
                        <div className="w-full h-full" >
                            <MarketCap />
                        </div>
                        <div className="w-full">
                            <TrendingTopics />
                        </div>
                    </div>

                    <div className="w-full mt-4 shrink-0">      
                        <Warning />
                    </div>
                    <div className="w-full mt-4 shrink-0">      
                        <LiveMarketTable />
                    </div>

            </div>
        </div>
    );
}