"use client";

import React, { useState } from "react";
import {
    CNERGYIcon,
    BOPIcon,
    HASCOLIcon,
    PRLIcon,
} from "@components/Svgs/StockName/StockName";

interface StockSelectionModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSelectStock?: (stock: string) => void;
}

// Search Icon - matching the design exactly
const SearchIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M11.5 21C16.7467 21 21 16.7467 21 11.5C21 6.25329 16.7467 2 11.5 2C6.25329 2 2 6.25329 2 11.5C2 16.7467 6.25329 21 11.5 21Z" stroke="#9AA0A6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M22 22L20 20" stroke="#9AA0A6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>

);

interface Stock {
    id: string;
    name: string;
    icon: React.ComponentType<{ className?: string }>;
}

const wishlistStocks: Stock[] = [
    { id: "CNERGY", name: "CNERGY", icon: CNERGYIcon },
    { id: "BOP", name: "BOP", icon: BOPIcon },
    { id: "HASCOL", name: "HASCOL", icon: HASCOLIcon },
    { id: "PRL", name: "PRL", icon: PRLIcon },
    { id: "HASCOL2", name: "HASCOL", icon: HASCOLIcon },
];

const allStocks: Stock[] = [
    { id: "CNERGY", name: "CNERGY", icon: CNERGYIcon },
    { id: "BOP", name: "BOP", icon: BOPIcon },
    { id: "HASCOL", name: "HASCOL", icon: HASCOLIcon },
    { id: "PRL", name: "PRL", icon: PRLIcon },
    { id: "HASCOL2", name: "HASCOL", icon: HASCOLIcon },
];

export default function StockSelectionModal({
    isOpen,
    onClose,
    onSelectStock,
}: StockSelectionModalProps) {
    const [searchQuery, setSearchQuery] = useState("");

    if (!isOpen) return null;

    const filteredWishlist = wishlistStocks.filter((stock) =>
        stock.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const filteredStocks = allStocks.filter((stock) =>
        stock.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleStockClick = (stock: Stock) => {
        if (onSelectStock) {
            onSelectStock(stock.id);
        }
        onClose();
    };

    const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
            onClick={handleBackdropClick}
        >
            <div className="flex flex-col items-center">
                {/* Search Bar - Outside the white card */}
                <div className="mb-2">
                    <div className="flex items-center bg-white rounded-full px-5 h-[56px] w-[600px] shadow-sm">
                        <SearchIcon />
                        <input
                            type="text"
                            placeholder="Search stocks here"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="flex-1 outline-none py-3 pl-3 pr-4 bg-transparent text-gray-900 placeholder:text-[#9CA3AF] placeholder:font-normal placeholder:text-base placeholder:leading-[140%] placeholder:tracking-normal"
                            style={{ fontFamily: 'Manrope' }}
                        />
                    </div>
                </div>

                {/* White Card Content */}
                <div className="bg-white rounded-xl w-[600px] shadow-lg overflow-hidden">
                    <div className="py-4 max-h-[60vh] overflow-y-auto scrollbar-hide">
                        {/* Wishlist Section */}
                        <div className="px-5">
                            <h3 className="text-sm font-normal text-[#9CA3AF] mb-3">
                                Wishlist
                            </h3>
                            <div>
                                {filteredWishlist.map((stock, index) => {
                                    const IconComponent = stock.icon;
                                    return (
                                        <button
                                            key={`wishlist-${stock.id}-${index}`}
                                            onClick={() => handleStockClick(stock)}
                                            className="w-full flex items-center gap-3 py-2.5 hover:bg-gray-50 transition-colors cursor-pointer text-left"
                                        >
                                            <div className="w-5 h-5 flex items-center justify-center">
                                                <IconComponent />
                                            </div>
                                            <span className="text-sm text-gray-900">{stock.name}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Divider */}
                        <div className="w-full h-px bg-[#E5E7EB] my-3 mx-5" style={{ width: 'calc(100% - 40px)' }} />

                        {/* Stocks Section */}
                        <div className="px-5">
                            <h3 className="text-sm font-normal text-[#9CA3AF] mb-3">
                                Stocks
                            </h3>
                            <div>
                                {filteredStocks.map((stock, index) => {
                                    const IconComponent = stock.icon;
                                    return (
                                        <button
                                            key={`stocks-${stock.id}-${index}`}
                                            onClick={() => handleStockClick(stock)}
                                            className="w-full flex items-center gap-3 py-2.5 hover:bg-gray-50 transition-colors cursor-pointer text-left"
                                        >
                                            <div className="w-5 h-5 flex items-center justify-center">
                                                <IconComponent />
                                            </div>
                                            <span className="text-sm text-gray-900">{stock.name}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}