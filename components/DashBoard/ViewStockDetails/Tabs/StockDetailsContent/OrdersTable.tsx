"use client";

import React, { useState } from "react";

// Chevron Down Icon
const ChevronDownIcon = () => (
    <svg width="11" height="7" viewBox="0 0 11 7" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1.11133 0C1.17963 0 1.244 0.0339565 1.28418 0.0888672L5.08887 5.33301L8.89355 0.0888672C8.93368 0.0340344 8.99821 9.49279e-05 9.06641 0H10.0713C10.1581 9.62077e-05 10.2089 0.0990054 10.1572 0.169922L5.43457 6.68066C5.26449 6.91633 4.91362 6.91631 4.74219 6.68066L0.0195312 0.169922C-0.0307854 0.0990859 0.0198225 0.000324254 0.106445 0H1.11133Z" fill="#010409"/>
    </svg>
    
);

const ChevronHeadIcon = () => ( 
    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M0.74984 0H9.12884C9.27715 3.16682e-05 9.42213 0.0440353 9.54543 0.126448C9.66874 0.208861 9.76485 0.325984 9.8216 0.463009C9.87835 0.600033 9.8932 0.750807 9.86428 0.896272C9.83535 1.04174 9.76395 1.17536 9.65909 1.28025L5.46959 5.46974C5.32894 5.61034 5.13821 5.68933 4.93934 5.68933C4.74047 5.68933 4.54974 5.61034 4.40909 5.46974L0.21959 1.28025C0.114733 1.17536 0.0433282 1.04174 0.0144026 0.896272C-0.0145231 0.750807 0.000329342 0.600033 0.0570819 0.463009C0.113834 0.325984 0.209939 0.208861 0.333246 0.126448C0.456554 0.0440353 0.601528 3.16682e-05 0.74984 0Z" fill="#8E95A6"/>
    </svg>
    
    
);

// Stock Icons (matching the image design)
const StockIcon = ({ symbol }: { symbol: string }) => {
    if (symbol === "CNERGY") {
        return (
            <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ backgroundColor: "#069B7E" }}>
                C
            </div>
        );
    } else if (symbol === "BOP") {
        return (
            <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ backgroundColor: "#FF9500" }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M8 2L10 6L14 7L10 8L8 12L6 8L2 7L6 6L8 2Z" fill="white"/>
                </svg>
            </div>
        );
    } else if (symbol === "HASCOL") {
        return (
            <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ backgroundColor: "#069B7E" }}>
                H
            </div>
        );
    } else if (symbol === "PRL") {
        return (
            <div className="w-6 h-6 rounded flex items-center justify-center text-[8px] font-bold" style={{ backgroundColor: "#007AFF" }}>
                <span className="text-blue-500">PR</span><span className="text-gray-400">L</span>
            </div>
        );
    }
    return null;
};

interface OrderRow {
    stockName: string;
    side: "Buy" | "Sell";
    qty: string;
    type: string;
    limitPrice: string;
    stopPrice: string;
    fillPrice: string;
    takeProfit: string;
    stopLimit: string;
    instruction: string;
    status: string;
    placingTime: string;
}

const sampleOrders: OrderRow[] = [
    {
        stockName: "CNERGY",
        side: "Buy",
        qty: "6.39",
        type: "6.39",
        limitPrice: "6.39",
        stopPrice: "6.39",
        fillPrice: "6.39",
        takeProfit: "6.39",
        stopLimit: "+0.902",
        instruction: "-",
        status: "Working",
        placingTime: "1.36x"
    },
    {
        stockName: "BOP",
        side: "Buy",
        qty: "6.39",
        type: "6.39",
        limitPrice: "6.39",
        stopPrice: "6.39",
        fillPrice: "6.39",
        takeProfit: "6.39",
        stopLimit: "+0.902",
        instruction: "-",
        status: "Working",
        placingTime: "1.36x"
    },
    {
        stockName: "HASCOL",
        side: "Buy",
        qty: "6.39",
        type: "6.39",
        limitPrice: "6.39",
        stopPrice: "6.39",
        fillPrice: "6.39",
        takeProfit: "6.39",
        stopLimit: "+0.902",
        instruction: "-",
        status: "Working",
        placingTime: "1.36x"
    },
    {
        stockName: "PRL",
        side: "Buy",
        qty: "6.39",
        type: "6.39",
        limitPrice: "6.39",
        stopPrice: "6.39",
        fillPrice: "6.39",
        takeProfit: "6.39",
        stopLimit: "+0.902",
        instruction: "-",
        status: "Working",
        placingTime: "1.36x"
    }
];

export default function OrdersTable() {
    const [filter, setFilter] = useState("All Order");

    return (
        <div className="w-full bg-white">
            {/* Dropdown Filter */}
            <div className="px-4 py-3 ">
                <button className="flex items-center gap-2 px-3 py-2 border border-[#9AA0A6] rounded-full text-xs font-medium text-gray-900 hover:bg-gray-50 transition-colors">
                    <span>{filter}</span>
                    <ChevronDownIcon />
                </button>
            </div>

            {/* Table */}
            <div className="overflow-x-auto px-4 pb-4">
                <div className="rounded-lg border border-gray-200 overflow-hidden">
                    <table className="w-full border-collapse">
                        {/* Table Header */}
                        <thead>
                            <tr className=" border-b border-gray-200">
                                <th className="px-4 py-5 text-left text-xs font-medium text-gray-900 whitespace-nowrap">
                                    <div className="flex items-center gap-4">
                                        <span className="text-[#727A90] font-semibold">Stock Name</span>
                                        <ChevronHeadIcon />
                                    </div>
                                </th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90]whitespace-nowrap">Side</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">QTY</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">Type</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">Limit Price</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">Stop Price</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">Fill Price</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">Take Profit</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">
                                    <div className="flex items-center gap-4">
                                        <span>Stop Limit</span>
                                        <ChevronHeadIcon />
                                    </div>
                                </th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">Instruction</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">Status</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">Placing Time</th>
                            </tr>
                        </thead>
                        
                        {/* Table Body */}
                        <tbody className="bg-white">
                            {sampleOrders.map((order, index) => (
                                <tr 
                                    key={index} 
                                    className={`${
                                        index !== sampleOrders.length - 1 ? "border-b border-gray-200" : ""
                                    } ${
                                        index % 2 === 0 ? "bg-white" : "bg-gray-50"
                                    } hover:bg-gray-100 transition-colors`}
                                >
                                    <td className="px-4 py-5 text-sm whitespace-nowrap">
                                        <div className="flex items-center gap-2">
                                            <StockIcon symbol={order.stockName} />
                                            <span className="text-[#010409] font-medium">{order.stockName}</span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-5 text-sm text-primary font-medium whitespace-nowrap">{order.side}</td>
                                    <td className="px-4 py-5 text-sm text-[#010409] whitespace-nowrap">{order.qty}</td>
                                    <td className="px-4 py-5 text-sm text-[#010409] whitespace-nowrap">{order.type}</td>
                                    <td className="px-4 py-5 text-sm text-[#010409] whitespace-nowrap">{order.limitPrice}</td>
                                    <td className="px-4 py-5 text-sm text-[#010409] whitespace-nowrap">{order.stopPrice}</td>
                                    <td className="px-4 py-5 text-sm text-[#010409] whitespace-nowrap">{order.fillPrice}</td>
                                    <td className="px-4 py-5 text-sm text-[#010409] whitespace-nowrap">{order.takeProfit}</td>
                                    <td className="px-4 py-5 text-sm text-[#34C759] font-medium whitespace-nowrap">{order.stopLimit}</td>
                                    <td className="px-4 py-5 text-sm text-[#010409] whitespace-nowrap">{order.instruction}</td>
                                    <td className="px-4 py-5 text-sm text-primary font-medium whitespace-nowrap">{order.status}</td>
                                    <td className="px-4 py-5 text-sm text-[#010409] whitespace-nowrap">{order.placingTime}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

