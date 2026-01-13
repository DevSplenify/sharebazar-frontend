"use client";

import React, { useState } from "react";

interface BazaarMapHeaderProps {
    onCategoryChange?: (category: string) => void;
    onIndexChange?: (index: string) => void;
    onSortChange?: (sort: string) => void;
}

export default function BazaarMapHeader({
    onCategoryChange,
    onIndexChange,
    onSortChange,
}: BazaarMapHeaderProps) {
    const [activeCategory, setActiveCategory] = useState("All");
    const [selectedIndex, setSelectedIndex] = useState("KSI ALL");
    const [selectedSort, setSelectedSort] = useState("By Performance");

    const categories = ["All", "Health", "Technology", "Finance", "Communication"];
    const indexOptions = ["KSI ALL", "KSI 50", "KSI 100", "KSI 200"];
    const sortOptions = ["By Performance", "By Market Cap", "By Volume", "By Change"];

    const handleCategoryClick = (category: string) => {
        setActiveCategory(category);
        onCategoryChange?.(category);
    };

    const handleIndexChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setSelectedIndex(e.target.value);
        onIndexChange?.(e.target.value);
    };

    const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setSelectedSort(e.target.value);
        onSortChange?.(e.target.value);
    };

    return (
        <div className="mb-4 shrink-0">
            {/* Title */}
            <h1 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">Bazaar Map</h1>

            {/* Controls Row */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                {/* Category Tabs */}
                <div className="flex items-center gap-2 flex-wrap">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => handleCategoryClick(category)}
                            className={`px-4 py-1.5 text-sm font-medium rounded-full transition-colors cursor-pointer ${activeCategory === category
                                ? "bg-primary text-white"
                                : "bg-[#f8f9fa] text-gray-700 border border-gray-200 hover:bg-gray-200"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Dropdowns */}
                <div className="flex items-center gap-3">
                    {/* Index Dropdown */}
                    <div className="relative">
                        <select
                            value={selectedIndex}
                            onChange={handleIndexChange}
                            className="appearance-none bg-[#f8f9fa] border border-gray-200 rounded-full pl-3 pr-8 py-2 text-sm text-[#010409] cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/20 min-w-[130px]"
                        >
                            {indexOptions.map((option) => (
                                <option key={option} value={option}>
                                    Index: {option}
                                </option>
                            ))}
                        </select>
                        <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M14.8086 6.58105C14.8796 6.51 15.0022 6.51 15.0732 6.58105C15.1439 6.65216 15.1442 6.77477 15.0732 6.8457L10.1826 11.7354C9.85795 12.0599 9.42976 12.2255 9.00098 12.2256C8.57202 12.2256 8.14313 12.0601 7.81836 11.7354L2.92871 6.8457C2.85766 6.77465 2.85766 6.65211 2.92871 6.58105C2.99976 6.51 3.12231 6.51 3.19336 6.58105L8.08301 11.4707C8.58939 11.977 9.41153 11.9769 9.91797 11.4707L14.8086 6.58105Z" fill="#010409" stroke="#80868B" strokeWidth="0.75" />
                            </svg>
                        </div>
                    </div>

                    {/* Sort Dropdown */}
                    <div className="relative">
                        <select
                            value={selectedSort}
                            onChange={handleSortChange}
                            className="appearance-none bg-[#f8f9fa] border border-gray-200 rounded-full pl-3 pr-8 py-2 text-sm text-[#010409] cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/20 min-w-[130px]"
                        >
                            {sortOptions.map((option) => (
                                <option key={option} value={option}>
                                    {option}
                                </option>
                            ))}
                        </select>
                        <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M14.8086 6.58105C14.8796 6.51 15.0022 6.51 15.0732 6.58105C15.1439 6.65216 15.1442 6.77477 15.0732 6.8457L10.1826 11.7354C9.85795 12.0599 9.42976 12.2255 9.00098 12.2256C8.57202 12.2256 8.14313 12.0601 7.81836 11.7354L2.92871 6.8457C2.85766 6.77465 2.85766 6.65211 2.92871 6.58105C2.99976 6.51 3.12231 6.51 3.19336 6.58105L8.08301 11.4707C8.58939 11.977 9.41153 11.9769 9.91797 11.4707L14.8086 6.58105Z" fill="#010409" stroke="#80868B" strokeWidth="0.75" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}