"use client";

import React, { useState } from "react";

// Portfolio Book Icon (Purple)
const PortfolioBookIcon = () => (
    <svg width="52" height="52" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="26" cy="26" r="26" fill="#F8F9FA" />
        <path d="M26 36.0795C25.7 36.0795 25.4 36.0095 25.15 35.8695C23.28 34.8495 19.99 33.7695 17.93 33.4995L17.64 33.4595C16.33 33.2995 15.25 32.0695 15.25 30.7395V18.6595C15.25 17.8695 15.56 17.1495 16.13 16.6295C16.7 16.1095 17.44 15.8595 18.22 15.9295C20.42 16.0995 23.74 17.1995 25.62 18.3795L25.86 18.5195C25.93 18.5595 26.08 18.5595 26.14 18.5295L26.3 18.4295C28.18 17.2495 31.5 16.1295 33.71 15.9395C33.73 15.9395 33.81 15.9395 33.83 15.9395C34.56 15.8695 35.31 16.1295 35.87 16.6495C36.44 17.1695 36.75 17.8895 36.75 18.6795V30.7495C36.75 32.0895 35.67 33.3095 34.35 33.4695L34.02 33.5095C31.96 33.7795 28.66 34.8695 26.83 35.8795C26.59 36.0195 26.3 36.0795 26 36.0795ZM17.98 17.4195C17.66 17.4195 17.37 17.5295 17.14 17.7395C16.89 17.9695 16.75 18.2995 16.75 18.6595V30.7395C16.75 31.3295 17.26 31.8995 17.83 31.9795L18.13 32.0195C20.38 32.3195 23.83 33.4495 25.83 34.5395C25.92 34.5795 26.05 34.5895 26.1 34.5695C28.1 33.4595 31.57 32.3195 33.83 32.0195L34.17 31.9795C34.74 31.9095 35.25 31.3295 35.25 30.7395V18.6695C35.25 18.2995 35.11 17.9795 34.86 17.7395C34.6 17.5095 34.27 17.3995 33.9 17.4195C33.88 17.4195 33.8 17.4195 33.78 17.4195C31.87 17.5895 28.79 18.6195 27.11 19.6695L26.95 19.7795C26.4 20.1195 25.62 20.1195 25.09 19.7895L24.85 19.6495C23.14 18.5995 20.06 17.5795 18.1 17.4195C18.06 17.4195 18.02 17.4195 17.98 17.4195Z" fill="#8025EC" />
        <path d="M26 35.2402C25.59 35.2402 25.25 34.9002 25.25 34.4902V19.4902C25.25 19.0802 25.59 18.7402 26 18.7402C26.41 18.7402 26.75 19.0802 26.75 19.4902V34.4902C26.75 34.9102 26.41 35.2402 26 35.2402Z" fill="#8025EC" />
        <path d="M21.75 23.2402H19.5C19.09 23.2402 18.75 22.9002 18.75 22.4902C18.75 22.0802 19.09 21.7402 19.5 21.7402H21.75C22.16 21.7402 22.5 22.0802 22.5 22.4902C22.5 22.9002 22.16 23.2402 21.75 23.2402Z" fill="#8025EC" />
        <path d="M22.5 26.2402H19.5C19.09 26.2402 18.75 25.9002 18.75 25.4902C18.75 25.0802 19.09 24.7402 19.5 24.7402H22.5C22.91 24.7402 23.25 25.0802 23.25 25.4902C23.25 25.9002 22.91 26.2402 22.5 26.2402Z" fill="#8025EC" />
    </svg>

);

// Three Dots Menu Icon
const MoreIcon = () => (
    <svg width="18" height="4" viewBox="0 0 18 4" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 2C4 3.10457 3.10457 4 2 4C0.89543 4 0 3.10457 0 2C0 0.89543 0.89543 0 2 0C3.10457 0 4 0.89543 4 2Z" fill="#010409" />
        <path d="M11 2C11 3.10457 10.1046 4 9 4C7.89543 4 7 3.10457 7 2C7 0.89543 7.89543 0 9 0C10.1046 0 11 0.89543 11 2Z" fill="#010409" />
        <path d="M18 2C18 3.10457 17.1046 4 16 4C14.8954 4 14 3.10457 14 2C14 0.89543 14.8954 0 16 0C17.1046 0 18 0.89543 18 2Z" fill="#010409" />
    </svg>

);

// Chevron Down Icon
const ChevronDownIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M4 6L8 10L12 6"
            stroke="#1A1A1A"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

interface PortfolioCardProps {
    name: string;
    updated: string;
    yields: string;
    holdings: string;
    realizedProfit: string;
    unrealizedProfit: string;
}

const PortfolioCard = ({
    name,
    updated,
    yields,
    holdings,
    realizedProfit,
    unrealizedProfit,
}: PortfolioCardProps) => {
    return (
        <div className="bg-white border border-gray-200 rounded-lg p-4">
            {/* Header Section */}
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center shrink-0">
                        <PortfolioBookIcon />
                    </div>
                    <div className="flex flex-col">
                        <h3 className="text-base font-bold text-gray-900">{name}</h3>
                        <p className="text-sm text-gray-500">{updated}</p>
                    </div>
                </div>
                <button className="p-1 hover:bg-gray-50 rounded transition-colors cursor-pointer">
                    <MoreIcon />
                </button>
            </div>

            {/* Data Section - 4 Columns */}
            <div className="bg-[#F8F9FA] rounded-lg p-4">
                <div className="grid grid-cols-4 gap-4">
                    {/* Column 1: Yields */}
                    <div className="flex flex-col">
                        <p className="text-xs text-[#010409] font-medium mb-1">Yields</p>
                        <p className="text-sm font-medium text-gray-900">{yields}</p>
                    </div>

                    {/* Column 2: Holdings */}
                    <div className="flex flex-col">
                        <p className="text-xs text-[#010409] font-medium mb-1">Holdings</p>
                        <p className="text-sm font-medium text-gray-900">{holdings}</p>
                    </div>

                    {/* Column 3: Realized Profit */}
                    <div className="flex flex-col">
                        <p className="text-xs text-[#010409] font-medium mb-1">Realized Profit</p>
                        <p className="text-sm font-medium text-[#34C759]">{realizedProfit}</p>
                    </div>

                    {/* Column 4: Unrealized Profit */}
                    <div className="flex flex-col">
                        <p className="text-xs text-[#010409] font-medium mb-1">Unrealized Profit</p>
                        <p className="text-sm font-medium text-[#FF383C]">{unrealizedProfit}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default function Portfolios() {
    const [selectedFilter, setSelectedFilter] = useState("All");

    const portfolios = [
        {
            name: "Portfolio 1",
            updated: "Updated 2 days ago",
            yields: "-",
            holdings: "2511.00",
            realizedProfit: "+10%",
            unrealizedProfit: "-12.05 %",
        },
        {
            name: "Portfolio 1",
            updated: "Updated 2 days ago",
            yields: "-",
            holdings: "2511.00",
            realizedProfit: "+10%",
            unrealizedProfit: "-12.05 %",
        },
    ];

    return (
        <div className="w-full h-full border border-gray-200 rounded-lg ">
            {/* Header */}
            <div className="px-4 sm:px-4 py-4 flex items-center justify-between  shrink-0">
                <h3 className="text-lg sm:text-xl font-bold text-gray-900">Portfolios</h3>
                <button className="px-3 py-2  border border-gray-200 rounded-full text-sm text-[#010409] hover:bg-gray-100 transition-colors flex items-center gap-2">
                    <span>All</span>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M16.6004 7.45801L11.1671 12.8913C10.5254 13.533 9.47539 13.533 8.83372 12.8913L3.40039 7.45801" stroke="#010409" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>

                </button>
            </div>

            {/* Portfolio Cards */}
            <div className="space-y-4 px-2">
                {portfolios.map((portfolio, index) => (
                    <PortfolioCard
                        key={index}
                        name={portfolio.name}
                        updated={portfolio.updated}
                        yields={portfolio.yields}
                        holdings={portfolio.holdings}
                        realizedProfit={portfolio.realizedProfit}
                        unrealizedProfit={portfolio.unrealizedProfit}
                    />
                ))}
            </div>
        </div>
    );
}

