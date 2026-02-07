"use client";

import React, { useState } from "react";

// Search Icon
const SearchIcon = () => (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5.35742 0C6.78758 7.25504e-05 8.13391 0.557034 9.14453 1.56934C10.1552 2.58184 10.7139 3.92528 10.7139 5.35742C10.7138 6.55364 10.3249 7.69086 9.60547 8.62109L14.2432 13.2588C14.2567 13.2724 14.2671 13.2889 14.2744 13.3066C14.2817 13.3243 14.2861 13.3432 14.2861 13.3623C14.2861 13.3815 14.2818 13.4012 14.2744 13.4189C14.2671 13.4364 14.2565 13.4524 14.2432 13.4658L13.4639 14.2432C13.4504 14.2565 13.4345 14.2671 13.417 14.2744C13.3992 14.2818 13.3796 14.2861 13.3604 14.2861C13.3412 14.2861 13.3223 14.2817 13.3047 14.2744C13.2869 14.2671 13.2704 14.2568 13.2568 14.2432L8.62012 9.60742C7.68983 10.3252 6.55375 10.7138 5.35742 10.7139C3.92528 10.7139 2.58005 10.157 1.56934 9.14453C0.558819 8.13391 7.27828e-05 6.78758 0 5.35742C0 3.92528 0.556836 2.58005 1.56934 1.56934C2.58005 0.558622 3.92706 0 5.35742 0ZM5.35742 1.35742C4.28957 1.35742 3.28546 1.77296 2.52832 2.52832C1.77296 3.28368 1.35742 4.28957 1.35742 5.35742C1.35749 6.42508 1.77316 7.42849 2.52832 8.18555C3.28546 8.9409 4.28957 9.35742 5.35742 9.35742C6.42517 9.35735 7.42847 8.94084 8.18555 8.18555C8.94084 7.43026 9.35735 6.42518 9.35742 5.35742C9.35742 4.28957 8.9409 3.28546 8.18555 2.52832C7.43028 1.77138 6.42508 1.35749 5.35742 1.35742Z" fill="#9CA3AF" />
    </svg>
);

// Down Arrow Icon for percentage
const DownArrowIcon = () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fill-rule="evenodd" clip-rule="evenodd" d="M6.75 12.9375C6.43934 12.9375 6.1875 13.1893 6.1875 13.5C6.1875 13.8107 6.43934 14.0625 6.75 14.0625H13.5C13.8107 14.0625 14.0625 13.8107 14.0625 13.5V6.75C14.0625 6.43934 13.8107 6.1875 13.5 6.1875C13.1893 6.1875 12.9375 6.43934 12.9375 6.75V12.142L4.89775 4.10225C4.67808 3.88258 4.32192 3.88258 4.10225 4.10225C3.88258 4.32192 3.88258 4.67808 4.10225 4.89775L12.142 12.9375H6.75Z" fill="#FF383C" />
    </svg>

);

interface Stock {
    id: string;
    name: string;
    badge: string;
    price: string;
    change: string;
    isPositive?: boolean;
}

const stocks: Stock[] = [
    { id: "CNERGY", name: "CNERGY", badge: "TRL", price: "169,988,61", change: "-1.65%", isPositive: false },
    { id: "OGDCL", name: "OGDCL", badge: "TRN", price: "162,450,22", change: "-0.30%", isPositive: false },
    { id: "PPL", name: "PPL", badge: "TRO", price: "170,500,45", change: "+2.10%", isPositive: false },
    { id: "TPLRF2", name: "TPLRF2", badge: "TRM", price: "174,250,00", change: "+0.45%", isPositive: false },
    { id: "TPLRF2-2", name: "TPLRF2", badge: "TRM", price: "174,250,00", change: "+0.45%", isPositive: false },
];

interface StocksNamesProps {
    selectedStockId?: string;
    onSelectStock?: (stockId: string) => void;
}

export default function StocksNames({ selectedStockId = "CNERGY", onSelectStock }: StocksNamesProps) {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeTab, setActiveTab] = useState<"stocks" | "watchlist">("stocks");

    const filteredStocks = stocks.filter((stock) =>
        stock.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="w-full h-full border border-gray-200 rounded-lg flex flex-col p-5">
            {/* Header */}
            <div className="mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Stocks</h3>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-2 mb-4">
                <button
                    onClick={() => setActiveTab("stocks")}
                    className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${activeTab === "stocks"
                            ? "bg-[#069B7E] text-white"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                >
                    Stocks
                </button>
                <button
                    onClick={() => setActiveTab("watchlist")}
                    className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${activeTab === "watchlist"
                            ? "bg-[#069B7E] text-white"
                            : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-200"
                        }`}
                >
                    Watchlist
                </button>
            </div>

            {/* Search */}
            <div className="mb-4">
                <div className="flex items-center bg-white border border-[#dadce0] rounded-full px-4">
                    <input
                        type="text"
                        placeholder="Search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="flex-1 outline-none py-1 text-sm bg-transparent text-[#80868B] placeholder:text-black"
                    />
                    <div className="self-stretch w-px bg-gray-200 mx-3" />
                    <SearchIcon />
                </div>
            </div>

            {/* Stock List */}
            <div className="flex-1 flex flex-col gap-3 overflow-y-auto">
                {filteredStocks.map((stock) => {
                    const isSelected = stock.id === selectedStockId;
                    return (
                        <div
                            key={stock.id}
                            onClick={() => onSelectStock?.(stock.id)}
                            className={`px-4 py-4 flex items-center rounded-2xl cursor-pointer transition-all ${isSelected
                                    ? "bg-[#e6f5f2] border-2 border-[#069B7E]"
                                    : "bg-gray-50 border-2 border-transparent hover:bg-gray-100"
                                }`}
                        >
                            {/* Left side - Name and Badge */}
                            <div className="flex flex-col gap-1.5">
                                <span className="text-sm font-semibold text-[#010409]">
                                    {stock.name}
                                </span>
                                <span className="px-2.5 py-0.5 bg-gray-200 rounded-full text-xs font-semibold text-[#010409] w-fit">
                                    {stock.badge}
                                </span>
                            </div>

                            {/* Right side - Price and Change */}
                            <div className="ml-auto flex flex-col items-end gap-1">
                                <span className="text-sm font-semibold text-gray-900">
                                    {stock.price}
                                </span>
                                <div className="flex items-center gap-0.5">
                                    <DownArrowIcon />
                                    <span className="text-xs font-medium text-[#FF383C]">
                                        {stock.change}
                                    </span>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}