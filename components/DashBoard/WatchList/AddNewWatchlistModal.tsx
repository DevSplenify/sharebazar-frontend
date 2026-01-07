"use client";

import React, { useState, useRef, useEffect } from "react";
import { CNERGYIcon, BOPIcon, HASCOLIcon, PRLIcon, PAELIcon } from "@components/Svgs/StockName/StockName";

interface AddNewWatchlistModalProps {
    isOpen: boolean;
    onClose: () => void;
}

interface StockOption {
    value: string;
    label: string;
    symbol: string;
}

export default function AddNewWatchlistModal({ isOpen, onClose }: AddNewWatchlistModalProps) {
    const [watchlistName, setWatchlistName] = useState("");
    const [selectedStocks, setSelectedStocks] = useState<string[]>([]);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Sample stock options - in real app, this would come from API
    const stockOptions: StockOption[] = [
        { value: "CNERGY", label: "Cnergyico PK Limited", symbol: "CNERGY" },
        { value: "PRL", label: "PRL", symbol: "PRL" },
        { value: "BOP", label: "BOP", symbol: "BOP" },
        { value: "HASCOL", label: "HASCOL", symbol: "HASCOL" },
        { value: "PAEL", label: "PAEL", symbol: "PAEL" },
    ];

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleToggleStock = (value: string) => {
        setSelectedStocks((prev) =>
            prev.includes(value)
                ? prev.filter((v) => v !== value)
                : [...prev, value]
        );
        // Close dropdown after selection so user can see the chips
        setIsDropdownOpen(false);
    };

    const handleRemoveStock = (value: string) => {
        setSelectedStocks((prev) => prev.filter((v) => v !== value));
    };

    const getStockLabel = (value: string) => {
        return stockOptions.find((opt) => opt.value === value)?.label || value;
    };

    const getStockSymbol = (value: string) => {
        return stockOptions.find((opt) => opt.value === value)?.symbol || value;
    };

    const getStockIcon = (symbol: string) => {
        const iconMap: { [key: string]: React.ReactNode } = {
            CNERGY: <CNERGYIcon />,
            BOP: <BOPIcon />,
            HASCOL: <HASCOLIcon />,
            PRL: <PRLIcon />,
            PAEL: <PAELIcon />,
        };
        return iconMap[symbol] || null;
    };

    const handleSubmit = () => {
        // Handle create watchlist logic here
        console.log("Creating watchlist:", { name: watchlistName, stocks: selectedStocks });
        onClose();
        // Reset form
        setWatchlistName("");
        setSelectedStocks([]);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
            <div className="bg-white rounded-lg w-full max-w-4xl mx-4">
                {/* Header */}
                <div className="flex items-center justify-between p-6 pb-4">
                    <h2 className="text-xl font-bold text-gray-900">Add New Watchlist</h2>
                    <button
                        onClick={onClose}
                        className="p-1 cursor-pointer hover:bg-gray-100 rounded-full transition-colors"
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M12 22.75C6.07 22.75 1.25 17.93 1.25 12C1.25 6.07 6.07 1.25 12 1.25C17.93 1.25 22.75 6.07 22.75 12C22.75 17.93 17.93 22.75 12 22.75ZM12 2.75C6.9 2.75 2.75 6.9 2.75 12C2.75 17.1 6.9 21.25 12 21.25C17.1 21.25 21.25 17.1 21.25 12C21.25 6.9 17.1 2.75 12 2.75Z"
                                fill="#010409"
                            />
                            <path
                                d="M9.16937 15.5804C8.97937 15.5804 8.78938 15.5104 8.63938 15.3604C8.34938 15.0704 8.34938 14.5904 8.63938 14.3004L14.2994 8.64035C14.5894 8.35035 15.0694 8.35035 15.3594 8.64035C15.6494 8.93035 15.6494 9.41035 15.3594 9.70035L9.69937 15.3604C9.55937 15.5104 9.35937 15.5804 9.16937 15.5804Z"
                                fill="#010409"
                            />
                            <path
                                d="M14.8294 15.5804C14.6394 15.5804 14.4494 15.5104 14.2994 15.3604L8.63938 9.70035C8.34938 9.41035 8.34938 8.93035 8.63938 8.64035C8.92937 8.35035 9.40937 8.35035 9.69937 8.64035L15.3594 14.3004C15.6494 14.5904 15.6494 15.0704 15.3594 15.3604C15.2094 15.5104 15.0194 15.5804 14.8294 15.5804Z"
                                fill="#010409"
                            />
                        </svg>
                    </button>
                </div>

                {/* Content */}
                <div className="px-6 space-y-4">
                    {/* Watchlist Name Input */}
                    <div>
                        <label className="block text-sm font-base text-black mb-2">Watchlist Name</label>
                        <input
                            type="text"
                            placeholder="write name here"
                            value={watchlistName}
                            onChange={(e) => setWatchlistName(e.target.value)}
                            className="w-full px-4 py-3 h-[44px] border-2 border-gray-300 rounded-lg bg-[#f8f9fa] hover:border-gray-400 focus:border-gray-400 focus:outline-none text-sm text-gray-900 placeholder:text-gray-500 transition-colors"
                        />
                    </div>

                    {/* Add Stocks Multi-Select Dropdown */}
                    <div>
                        <label className="block text-sm font-base text-black mb-2">Add Stocks</label>
                        <div className="relative" ref={dropdownRef}>
                            <button
                                type="button"
                                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                className="w-full flex items-center gap-3 px-4 py-3 h-[44px] border-2 border-gray-300 rounded-lg bg-[#f8f9fa] hover:border-gray-400 transition-colors cursor-pointer"
                            >
                                <span className="flex-1 text-sm text-gray-900 text-left">
                                    {selectedStocks.length > 0
                                        ? `${selectedStocks.length} stock${selectedStocks.length > 1 ? 's' : ''} selected`
                                        : "Select stocks"}
                                </span>
                                <svg
                                    width="20"
                                    height="20"
                                    viewBox="0 0 20 20"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                    className={`text-gray-400 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`}
                                >
                                    <path
                                        d="M5 7.5L10 12.5L15 7.5"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </button>

                            {/* Dropdown Options */}
                            {isDropdownOpen && (
                                <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg overflow-hidden">
                                    <div className="max-h-60 overflow-y-auto custom-scrollbar overflow-x-hidden">
                                        {stockOptions.map((option) => (
                                            <button
                                                key={option.value}
                                                type="button"
                                                onClick={() => {
                                                    handleToggleStock(option.value);
                                                }}
                                                className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-50 transition-colors cursor-pointer ${
                                                    selectedStocks.includes(option.value) ? "bg-gray-50" : ""
                                                }`}
                                            >
                                                {getStockIcon(option.symbol)}
                                                <span className="flex-1 text-sm text-gray-900">{option.label}</span>
                                                {selectedStocks.includes(option.value) && (
                                                    <svg
                                                        width="16"
                                                        height="16"
                                                        viewBox="0 0 16 16"
                                                        fill="none"
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        className="text-primary"
                                                    >
                                                        <path
                                                            d="M13.3333 4L6 11.3333L2.66667 8"
                                                            stroke="currentColor"
                                                            strokeWidth="2"
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                        />
                                                    </svg>
                                                )}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Selected Stocks Chips */}
                    {selectedStocks.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                            {selectedStocks.map((value) => (
                                <div
                                    key={value}
                                    className="inline-flex items-center gap-2 px-2 py-1.5 bg-[#f8f9fa] border border-primary rounded-full text-sm text-gray-900"
                                >
                                    <button
                                        type="button"
                                        onClick={() => handleRemoveStock(value)}
                                        className="flex items-center justify-center  rounded-full  transition-colors cursor-pointer"
                                    >
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M9.99935 18.9577C5.05768 18.9577 1.04102 14.941 1.04102 9.99935C1.04102 5.05768 5.05768 1.04102 9.99935 1.04102C14.941 1.04102 18.9577 5.05768 18.9577 9.99935C18.9577 14.941 14.941 18.9577 9.99935 18.9577ZM9.99935 2.29102C5.74935 2.29102 2.29102 5.74935 2.29102 9.99935C2.29102 14.2493 5.74935 17.7077 9.99935 17.7077C14.2493 17.7077 17.7077 14.2493 17.7077 9.99935C17.7077 5.74935 14.2493 2.29102 9.99935 2.29102Z" fill="#8025EC" />
                                            <path d="M7.64245 12.9841C7.48411 12.9841 7.32578 12.9258 7.20078 12.8008C6.95911 12.5591 6.95911 12.1591 7.20078 11.9174L11.9174 7.20078C12.1591 6.95911 12.5591 6.95911 12.8008 7.20078C13.0424 7.44245 13.0424 7.84245 12.8008 8.08411L8.08411 12.8008C7.96745 12.9258 7.80078 12.9841 7.64245 12.9841Z" fill="#8025EC" />
                                            <path d="M12.3591 12.9841C12.2008 12.9841 12.0424 12.9258 11.9174 12.8008L7.20078 8.08411C6.95911 7.84245 6.95911 7.44245 7.20078 7.20078C7.44245 6.95911 7.84245 6.95911 8.08411 7.20078L12.8008 11.9174C13.0424 12.1591 13.0424 12.5591 12.8008 12.8008C12.6758 12.9258 12.5174 12.9841 12.3591 12.9841Z" fill="#8025EC" />
                                        </svg>
                                    </button>
                                    {getStockIcon(getStockSymbol(value))}
                                    <span>{getStockLabel(value)}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer Buttons */}
                <div className="flex gap-2 justify-end px-6 py-6">
                    <button
                        onClick={onClose}
                        className="px-3 py-2 border border-gray-300 rounded-full text-sm font-medium text-gray-900 bg-white hover:bg-gray-50 transition-colors cursor-pointer"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        disabled={!watchlistName.trim() || selectedStocks.length === 0}
                        className="px-4 py-2 bg-primary text-white rounded-full text-sm font-medium hover:bg-primary/90 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Create Watchlist
                    </button>
                </div>
            </div>
        </div>
    );
}

