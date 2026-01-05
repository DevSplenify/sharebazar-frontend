"use client";

import React from "react";
import { WatchlistStock } from "./types";
import { ChevronHeadIcon } from "./Icons";
import { CNERGYIcon, BOPIcon, WTLIcon, HASCOLIcon, PRLIcon, PAELIcon, ABCDIcon, EFGHIcon } from "@components/Svgs/StockName/StockName";

interface WatchlistTableProps {
    stocks: WatchlistStock[];
}

export default function WatchlistTable({ stocks }: WatchlistTableProps) {
    // Helper function to determine if change is positive or negative
    const isPositiveChange = (changePercent: string) => changePercent.startsWith("+");

    // Helper function to get stock icon based on symbol
    const getStockIcon = (symbol: string) => {
        const iconMap: { [key: string]: React.ReactNode } = {
            CNERGY: <CNERGYIcon />,
            BOP: <BOPIcon />,
            WTL: <WTLIcon />,
            HASCOL: <HASCOLIcon />,
            PRL: <PRLIcon />,
            PAEL: <PAELIcon />,
            ABCD: <ABCDIcon />,
            EFGH: <EFGHIcon />,
        };
        return iconMap[symbol] || null;
    };

    return (
        <div className="overflow-x-auto border border-gray-200 rounded-lg ">
            <div className="overflow-hidden">
                <table className="w-full border-collapse">
                    {/* Table Header */}
                    <thead>
                        <tr className="border-b border-gray-200 bg-white">
                            <th className="px-4 py-5 text-left text-xs font-medium text-gray-900 whitespace-nowrap">
                                <div className="flex items-center gap-4">
                                    <span className="text-[#727A90] font-semibold">Stocks</span>
                                    <ChevronHeadIcon />
                                </div>
                            </th>
                            <th className="px-4 py-5 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">Current Value</th>
                            <th className="px-4 py-5 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">Change</th>
                            <th className="px-4 py-5 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">Volume</th>
                            <th className="px-4 py-5 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">
                                <div className="flex items-center gap-4">
                                    <span>Change</span>
                                    <ChevronHeadIcon />
                                </div>
                            </th>
                        </tr>
                    </thead>

                    {/* Table Body */}
                    <tbody className="bg-white">
                        {stocks.map((stock, index) => (
                            <tr
                                key={index}
                                className={`${
                                    index !== stocks.length - 1 ? "border-b border-gray-200" : ""
                                } ${
                                    index % 2 === 0 ? "bg-white" : "bg-gray-50"
                                } hover:bg-gray-100 transition-colors`}
                            >
                                <td className="px-4 py-5 text-sm whitespace-nowrap">
                                    <div className="flex items-center gap-2">
                                        {getStockIcon(stock.stockName)}
                                        <span className="text-[#010409] font-medium">{stock.stockName}</span>
                                    </div>
                                </td>
                                <td className="px-4 py-5 text-sm text-[#010409] whitespace-nowrap">{stock.currentValue}</td>
                                <td className="px-4 py-5 text-sm text-[#010409] whitespace-nowrap">{stock.change}</td>
                                <td className="px-4 py-5 text-sm text-[#010409] whitespace-nowrap">{stock.volume}</td>
                                <td className={`px-4 py-5 text-sm font-medium whitespace-nowrap ${isPositiveChange(stock.changePercent) ? "text-[#34C759]" : "text-[#FF3B30]"}`}>
                                    {stock.changePercent}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

