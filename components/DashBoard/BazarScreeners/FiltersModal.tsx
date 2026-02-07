"use client";

import React, { useState, useEffect } from "react";
import { SearchIcon } from "../GainersAndDecliners/Icons";

interface FiltersModalProps {
    isOpen: boolean;
    onClose: () => void;
    selectedIndicators: string[];
    onApply: (indicators: string[]) => void;
}

interface IndicatorOption {
    value: string;
    label: string;
}

// All available indicators
const allIndicators: IndicatorOption[] = [
    { value: "stock-symbol", label: "Stock Symbol" },
    { value: "open", label: "Open" },
    { value: "high", label: "High" },
    { value: "low", label: "Low" },
    { value: "close", label: "Close" },
    { value: "volume", label: "Volume" },
    { value: "r1", label: "R1" },
    { value: "sma-1d-20", label: "SMA (1d,20)" },
    { value: "sma-1d-50", label: "SMA (1d,50)" },
    { value: "sma-1d-200", label: "SMA (1d,200)" },
    { value: "bb-1d-20-2-u", label: "BB, (1d,20,2,U)" },
    { value: "s1", label: "S1" },
    { value: "pp", label: "PP" },
];

export default function FiltersModal({ isOpen, onClose, selectedIndicators: initialSelected, onApply }: FiltersModalProps) {
    const [selectedIndicators, setSelectedIndicators] = useState<string[]>(initialSelected);
    const [searchQuery, setSearchQuery] = useState("");

    // Update selected indicators when initialSelected changes
    useEffect(() => {
        setSelectedIndicators(initialSelected);
    }, [initialSelected]);

    const getIndicatorLabel = (value: string) => {
        return allIndicators.find((opt) => opt.value === value)?.label || value;
    };

    const handleAddIndicator = (value: string) => {
        if (!selectedIndicators.includes(value)) {
            setSelectedIndicators((prev) => [...prev, value]);
        }
    };

    const handleRemoveIndicator = (value: string) => {
        setSelectedIndicators((prev) => prev.filter((v) => v !== value));
    };

    const handleApply = () => {
        onApply(selectedIndicators);
        onClose();
    };

    const handleCancel = () => {
        // Reset to initial state
        setSelectedIndicators(initialSelected);
        onClose();
    };

    // Filter indicators based on search
    const filteredIndicators = allIndicators.filter((indicator) =>
        indicator.label.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
            <div className="bg-white rounded-2xl w-full max-w-[720px] mx-4 shadow-xl">
                {/* Header */}
                <div className="flex items-center justify-between px-8 pt-8 pb-6">
                    <h2 className="text-xl font-bold text-gray-900">Apply Filters</h2>
                    <button
                        onClick={handleCancel}
                        className="cursor-pointer hover:opacity-70 transition-opacity"
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M12 22.75C6.07 22.75 1.25 17.93 1.25 12C1.25 6.07 6.07 1.25 12 1.25C17.93 1.25 22.75 6.07 22.75 12C22.75 17.93 17.93 22.75 12 22.75ZM12 2.75C6.9 2.75 2.75 6.9 2.75 12C2.75 17.1 6.9 21.25 12 21.25C17.1 21.25 21.25 17.1 21.25 12C21.25 6.9 17.1 2.75 12 2.75Z"
                                fill="#292D32"
                            />
                            <path
                                d="M9.16937 15.5804C8.97937 15.5804 8.78938 15.5104 8.63938 15.3604C8.34938 15.0704 8.34938 14.5904 8.63938 14.3004L14.2994 8.64035C14.5894 8.35035 15.0694 8.35035 15.3594 8.64035C15.6494 8.93035 15.6494 9.41035 15.3594 9.70035L9.69937 15.3604C9.55937 15.5104 9.35937 15.5804 9.16937 15.5804Z"
                                fill="#292D32"
                            />
                            <path
                                d="M14.8294 15.5804C14.6394 15.5804 14.4494 15.5104 14.2994 15.3604L8.63938 9.70035C8.34938 9.41035 8.34938 8.93035 8.63938 8.64035C8.92937 8.35035 9.40937 8.35035 9.69937 8.64035L15.3594 14.3004C15.6494 14.5904 15.6494 15.0704 15.3594 15.3604C15.2094 15.5104 15.0194 15.5804 14.8294 15.5804Z"
                                fill="#292D32"
                            />
                        </svg>
                    </button>
                </div>

                {/* Content - Two Column Layout */}
                <div className="px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Left Column - Selected Indicators */}
                        <div>
                            <label className="block text-sm text-[#010409] mb-3">Selected Indicators</label>
                            <div className="border border-[#BDC1C6] rounded-xl p-3 min-h-[300px] max-h-[300px] overflow-y-auto custom-scrollbar bg-[#FAFAFA]">
                                <div className="space-y-2">
                                    {selectedIndicators.length > 0 ? (
                                        selectedIndicators.map((value) => (
                                            <div
                                                key={value}
                                                className="flex items-center justify-between px-4 py-[5px] bg-white border border-[#DADCE0] rounded-full"
                                            >
                                                <span className="text-sm text-[#010409]">{getIndicatorLabel(value)}</span>
                                                <button
                                                    type="button"
                                                    onClick={() => handleRemoveIndicator(value)}
                                                    className="cursor-pointer hover:opacity-70 transition-opacity"
                                                >
                                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path
                                                            d="M12 22.75C6.07 22.75 1.25 17.93 1.25 12C1.25 6.07 6.07 1.25 12 1.25C17.93 1.25 22.75 6.07 22.75 12C22.75 17.93 17.93 22.75 12 22.75ZM12 2.75C6.9 2.75 2.75 6.9 2.75 12C2.75 17.1 6.9 21.25 12 21.25C17.1 21.25 21.25 17.1 21.25 12C21.25 6.9 17.1 2.75 12 2.75Z"
                                                            fill="#069B7E"
                                                        />
                                                        <path
                                                            d="M9.16937 15.5804C8.97937 15.5804 8.78938 15.5104 8.63938 15.3604C8.34938 15.0704 8.34938 14.5904 8.63938 14.3004L14.2994 8.64035C14.5894 8.35035 15.0694 8.35035 15.3594 8.64035C15.6494 8.93035 15.6494 9.41035 15.3594 9.70035L9.69937 15.3604C9.55937 15.5104 9.35937 15.5804 9.16937 15.5804Z"
                                                            fill="#069B7E"
                                                        />
                                                        <path
                                                            d="M14.8294 15.5804C14.6394 15.5804 14.4494 15.5104 14.2994 15.3604L8.63938 9.70035C8.34938 9.41035 8.34938 8.93035 8.63938 8.64035C8.92937 8.35035 9.40937 8.35035 9.69937 8.64035L15.3594 14.3004C15.6494 14.5904 15.6494 15.0704 15.3594 15.3604C15.2094 15.5104 15.0194 15.5804 14.8294 15.5804Z"
                                                            fill="#069B7E"
                                                        />
                                                    </svg>
                                                </button>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="flex items-center justify-center h-full text-sm text-gray-400 py-8">
                                            No indicators selected
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Right Column - All Indicators */}
                        <div>
                            <label className="block text-sm text-[#010409] mb-3">All Indicators</label>
                            <div className="border bg-[#FAFAFA] border-[#BDC1C6] rounded-xl p-3 min-h-[300px] max-h-[300px] overflow-y-auto custom-scrollbar">
                                {/* Search Input */}
                                <div className="flex items-center bg-white border border-[#dadce0] rounded-full px-4 mb-3">
                                    <input
                                        type="text"
                                        placeholder="Search"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="outline-none py-1 text-sm w-full bg-transparent text-[#80868B] placeholder:text-black"
                                    />
                                    <div className="self-stretch w-px bg-gray-200 mx-3" />
                                    <SearchIcon />
                                </div>

                                {/* Indicators List */}
                                <div className="space-y-2">
                                    {filteredIndicators.length > 0 ? (
                                        filteredIndicators.map((indicator) => (
                                            <div
                                                key={indicator.value}
                                                className="flex items-center justify-between px-4 py-[5px] bg-white border border-[#DADCE0] rounded-full"
                                            >
                                                <span className="text-sm text-[#010409]">{indicator.label}</span>
                                                <button
                                                    type="button"
                                                    onClick={() => handleAddIndicator(indicator.value)}
                                                    className="cursor-pointer hover:opacity-70 transition-opacity"
                                                >
                                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M15 10.625H5C4.65833 10.625 4.375 10.3417 4.375 10C4.375 9.65833 4.65833 9.375 5 9.375H15C15.3417 9.375 15.625 9.65833 15.625 10C15.625 10.3417 15.3417 10.625 15 10.625Z" fill="#069B7E" />
                                                        <path d="M10 15.625C9.65833 15.625 9.375 15.3417 9.375 15V5C9.375 4.65833 9.65833 4.375 10 4.375C10.3417 4.375 10.625 4.65833 10.625 5V15C10.625 15.3417 10.3417 15.625 10 15.625Z" fill="#069B7E" />
                                                    </svg>

                                                </button>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="flex items-center justify-center text-sm text-gray-400 py-8">
                                            No indicators found
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Buttons */}
                <div className="flex gap-3 justify-end px-8 py-6">
                    <button
                        onClick={handleCancel}
                        className="px-6 py-2.5 border border-gray-300 rounded-full text-sm font-medium text-gray-900 bg-white hover:bg-gray-50 transition-colors cursor-pointer"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleApply}
                        className="px-6 py-2.5 bg-primary text-white rounded-full text-sm font-medium hover:bg-primary/90 transition-colors cursor-pointer"
                    >
                        Apply Filters
                    </button>
                </div>
            </div>
        </div>
    );
}