"use client";

import React, { useState } from "react";
import { StockTableProps } from "./types";
import { ChevronDownIcon, ChevronHeadIcon, SearchIcon, UpArrowIcon, DownArrowIcon } from "./Icons";
import { CNERGYIcon, BOPIcon, WTLIcon, HASCOLIcon, PRLIcon, PAELIcon, ABCDIcon, EFGHIcon } from "@components/Svgs/StockName/StockName";

export default function StockTable({ title, data, isGainer }: StockTableProps) {
    const [filter, setFilter] = useState("24H");
    const [searchQuery, setSearchQuery] = useState("");

    const filteredData = data.filter((stock) =>
        stock.stockName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Helper function to determine if change is positive or negative
    const isPositiveChange = (change: string) => change.startsWith("+");
    const isPositiveChangePercent = (changePercent: string) => changePercent.startsWith("+");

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
        <div className="w-full bg-white border border-gray-200 rounded-lg flex flex-col overflow-hidden">
            {/* Header */}
            <div className="px-4 sm:px-6 py-4 flex items-center justify-between shrink-0 border-b-2 border-gray-200">
                <div className="flex items-center gap-2">
                    {isGainer ? <UpArrowIcon /> : <DownArrowIcon />}
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900">{title}</h3>
                </div>

                {/* Right Side - Search and Filter */}
                <div className="flex items-center gap-3">
                    {/* Search Bar */}
                    <div className="hidden md:flex items-center bg-white border border-[#dadce0] rounded-full px-4">
                        <input
                            type="text"
                            placeholder="Search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="outline-none py-1 text-sm w-40 lg:w-56 bg-transparent text-[#80868B] placeholder:text-black"
                        />
                        <div className="self-stretch w-px bg-gray-200 mx-3" />
                        <SearchIcon />
                    </div>

                    {/* Filter Dropdown */}
                    <button className="flex items-center gap-2 px-3 py-2 border border-[#9AA0A6] rounded-full text-xs font-medium text-gray-900 hover:bg-gray-50 transition-colors">
                        <span>{filter}</span>
                        <ChevronDownIcon />
                    </button>
                </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto pb-4">
                <div className="overflow-hidden">
                    <table className="w-full border-collapse">
                        {/* Table Header */}
                        <thead>
                            <tr className="border-b border-gray-200 bg-gray-50">
                                <th className="px-4 py-5 text-left text-xs font-medium text-gray-900 whitespace-nowrap">
                                    <div className="flex items-center gap-4">
                                        <span className="text-[#727A90] font-semibold">Stocks</span>
                                        <ChevronHeadIcon />
                                    </div>
                                </th>
                                <th className="px-4 py-5 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">Last (PKR)</th>
                                <th className="px-4 py-5 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">
                                    <div className="flex items-center gap-4">
                                        <span>Change</span>
                                        <ChevronHeadIcon />
                                    </div>
                                </th>
                                <th className="px-4 py-5 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">Change %</th>
                                <th className="px-4 py-5 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">Volume</th>
                                <th className="px-4 py-5 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">Rel</th>
                            </tr>
                        </thead>

                        {/* Table Body */}
                        <tbody className="bg-white">
                            {filteredData.map((stock, index) => (
                                <tr
                                    key={index}
                                    className={`${
                                        index !== filteredData.length - 1 ? "border-b border-gray-200" : ""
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
                                    <td className="px-4 py-5 text-sm text-[#010409] whitespace-nowrap">{stock.lastPrice}</td>
                                    <td className="px-4 py-5 text-sm whitespace-nowrap">
                                        <span className={isPositiveChange(stock.change) ? "text-[#34C759] font-medium" : "text-[#FF3B30] font-medium"}>
                                            {stock.change}
                                        </span>
                                    </td>
                                    <td className={`px-4 py-5 text-sm font-medium whitespace-nowrap ${isPositiveChangePercent(stock.changePercent) ? "text-[#34C759]" : "text-[#FF3B30]"}`}>
                                        {stock.changePercent}
                                    </td>
                                    <td className="px-4 py-5 text-sm text-[#010409] whitespace-nowrap">{stock.volume}</td>
                                    <td className="px-4 py-5 text-sm text-[#010409] whitespace-nowrap">{stock.rel}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

