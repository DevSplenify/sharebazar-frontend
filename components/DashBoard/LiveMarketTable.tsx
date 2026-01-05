"use client";

import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { CNERGYIcon, BOPIcon, HASCOLIcon, PRLIcon, PAELIcon } from "@components/Svgs/StockName/StockName";
import ActionMenu from "./ActionMenu";
import AddToWatchlistModal from "./AddToWatchlistModal";

// Live Market Icon (Red square with white graph)
const LiveMarketIcon = () => (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="36" height="36" rx="18" fill="#FF3B30" />
        <path d="M13.7324 23.1254V21.4004" stroke="white" stroke-width="1.5" stroke-linecap="round" />
        <path d="M18 23.1258V19.6758" stroke="white" stroke-width="1.5" stroke-linecap="round" />
        <path d="M22.2676 23.1247V17.9414" stroke="white" stroke-width="1.5" stroke-linecap="round" />
        <path d="M22.2658 12.875L21.8824 13.325C19.7574 15.8083 16.9074 17.5667 13.7324 18.3583" stroke="white" stroke-width="1.5" stroke-linecap="round" />
        <path d="M19.8242 12.875H22.2659V15.3083" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M15.4993 26.3327H20.4993C24.666 26.3327 26.3327 24.666 26.3327 20.4993V15.4993C26.3327 11.3327 24.666 9.66602 20.4993 9.66602H15.4993C11.3327 9.66602 9.66602 11.3327 9.66602 15.4993V20.4993C9.66602 24.666 11.3327 26.3327 15.4993 26.3327Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>

);

// Search Icon
const SearchIcon = () => (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M5.35742 0C6.78758 7.25504e-05 8.13391 0.557034 9.14453 1.56934C10.1552 2.58184 10.7139 3.92528 10.7139 5.35742C10.7138 6.55364 10.3249 7.69086 9.60547 8.62109L14.2432 13.2588C14.2567 13.2724 14.2671 13.2889 14.2744 13.3066C14.2817 13.3243 14.2861 13.3432 14.2861 13.3623C14.2861 13.3815 14.2818 13.4012 14.2744 13.4189C14.2671 13.4364 14.2565 13.4524 14.2432 13.4658L13.4639 14.2432C13.4504 14.2565 13.4345 14.2671 13.417 14.2744C13.3992 14.2818 13.3796 14.2861 13.3604 14.2861C13.3412 14.2861 13.3223 14.2817 13.3047 14.2744C13.2869 14.2671 13.2704 14.2568 13.2568 14.2432L8.62012 9.60742C7.68983 10.3252 6.55375 10.7138 5.35742 10.7139C3.92528 10.7139 2.58005 10.157 1.56934 9.14453C0.558819 8.13391 7.27828e-05 6.78758 0 5.35742C0 3.92528 0.556836 2.58005 1.56934 1.56934C2.58005 0.558622 3.92706 0 5.35742 0ZM5.35742 1.35742C4.28957 1.35742 3.28546 1.77296 2.52832 2.52832C1.77296 3.28368 1.35742 4.28957 1.35742 5.35742C1.35749 6.42508 1.77316 7.42849 2.52832 8.18555C3.28546 8.9409 4.28957 9.35742 5.35742 9.35742C6.42517 9.35735 7.42847 8.94084 8.18555 8.18555C8.94084 7.43026 9.35735 6.42518 9.35742 5.35742C9.35742 4.28957 8.9409 3.28546 8.18555 2.52832C7.43028 1.77138 6.42508 1.35749 5.35742 1.35742Z"
            fill="#010409"
        />
    </svg>
);

// Chevron Down Icon
const ChevronDownIcon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16.6004 7.45898L11.1671 12.8923C10.5254 13.534 9.47539 13.534 8.83372 12.8923L3.40039 7.45898" stroke="#010409" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
    </svg>

);

// Three Dots Menu Icon
const MoreIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 16C13.1046 16 14 16.8954 14 18C14 19.1046 13.1046 20 12 20C10.8954 20 10 19.1046 10 18C10 16.8954 10.8954 16 12 16Z" fill="#010409" />
        <path d="M12 10C13.1046 10 14 10.8954 14 12C14 13.1046 13.1046 14 12 14C10.8954 14 10 13.1046 10 12C10 10.8954 10.8954 10 12 10Z" fill="#010409" />
        <path d="M12 4C13.1046 4 14 4.89543 14 6C14 7.10457 13.1046 8 12 8C10.8954 8 10 7.10457 10 6C10 4.89543 10.8954 4 12 4Z" fill="#010409" />
    </svg>

);

// Upward Arrow Icon (for Volume)
const UpArrowIcon = () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M6.75 5.0625C6.43934 5.0625 6.1875 4.81066 6.1875 4.5C6.1875 4.18934 6.43934 3.9375 6.75 3.9375H13.5C13.8107 3.9375 14.0625 4.18934 14.0625 4.5V11.25C14.0625 11.5607 13.8107 11.8125 13.5 11.8125C13.1893 11.8125 12.9375 11.5607 12.9375 11.25V5.85799L4.89775 13.8977C4.67808 14.1174 4.32192 14.1174 4.10225 13.8977C3.88258 13.6781 3.88258 13.3219 4.10225 13.1023L12.142 5.0625H6.75Z"
            fill="#34C759"
        />
    </svg>
);

const stockData = [
    { name: "CNERGY", icon: <CNERGYIcon />, ldcp: "6.39", open: "6.39", high: "6.39", low: "6.39", current: "6.39", volume: "+10.15%", change: "6.39%" },
    { name: "BOP", icon: <BOPIcon />, ldcp: "6.39", open: "6.39", high: "6.39", low: "6.39", current: "6.39", volume: "+10.15%", change: "6.39%" },
    { name: "HASCOL", icon: <HASCOLIcon />, ldcp: "6.39", open: "6.39", high: "6.39", low: "6.39", current: "6.39", volume: "+10.15%", change: "6.39%" },
    { name: "PRL", icon: <PRLIcon />, ldcp: "6.39", open: "6.39", high: "6.39", low: "6.39", current: "6.39", volume: "+10.15%", change: "6.39%" },
    { name: "PAEL", icon: <PAELIcon />, ldcp: "6.39", open: "6.39", high: "6.39", low: "6.39", current: "6.39", volume: "+10.15%", change: "6.39%" },
    { name: "HASCOL", icon: <HASCOLIcon />, ldcp: "6.39", open: "6.39", high: "6.39", low: "6.39", current: "6.39", volume: "+10.15%", change: "6.39%" },
];

export default function LiveMarketTable() {
    const [selectedSector, setSelectedSector] = useState("All Sectors");
    const [selectedTimeframe, setSelectedTimeframe] = useState("24H");
    const [openMenuId, setOpenMenuId] = useState<number | null>(null);
    const [menuPosition, setMenuPosition] = useState({ top: 0, left: 0 });
    const [mounted, setMounted] = useState(false);
    const [isWatchlistModalOpen, setIsWatchlistModalOpen] = useState(false);
    const [selectedStockForWatchlist, setSelectedStockForWatchlist] = useState<string>("");
    const buttonRefs = useRef<{ [key: number]: HTMLButtonElement | null }>({});
    const tableContainerRef = useRef<HTMLDivElement>(null);

    // Handle client-side mounting for portal
    useEffect(() => {
        setMounted(true);
    }, []);

    // Close menu on scroll (industry standard)
    useEffect(() => {
        if (openMenuId === null) return;

        const handleScroll = () => {
            setOpenMenuId(null);
        };

        // Listen to scroll on table container
        const container = tableContainerRef.current;
        if (container) {
            container.addEventListener("scroll", handleScroll, { passive: true });
        }

        // Listen to scroll on window
        window.addEventListener("scroll", handleScroll, { passive: true, capture: true });

        // Listen to scroll on all parent scrollable containers
        let currentElement: HTMLElement | null = container;
        const scrollableParents: HTMLElement[] = [];

        while (currentElement && currentElement !== document.body) {
            const parent = currentElement.parentElement;
            if (parent) {
                const style = window.getComputedStyle(parent);
                if (style.overflow === 'auto' || style.overflow === 'scroll' ||
                    style.overflowY === 'auto' || style.overflowY === 'scroll') {
                    scrollableParents.push(parent);
                    parent.addEventListener("scroll", handleScroll, { passive: true });
                }
            }
            currentElement = parent;
        }

        return () => {
            if (container) {
                container.removeEventListener("scroll", handleScroll);
            }
            window.removeEventListener("scroll", handleScroll, { capture: true });
            scrollableParents.forEach(parent => {
                parent.removeEventListener("scroll", handleScroll);
            });
        };
    }, [openMenuId]);

    const handleMenuClick = (stockIndex: number, event: React.MouseEvent<HTMLButtonElement>) => {
        event.stopPropagation();
        const button = buttonRefs.current[stockIndex];
        if (button) {
            const rect = button.getBoundingClientRect();
            const menuWidth = 250; // Menu width (matches ActionMenu min-w)
            const menuHeight = 120; // Approximate menu height
            const viewportWidth = window.innerWidth;
            const viewportHeight = window.innerHeight;

            // Calculate position - align right edge of menu with right edge of button
            let left = rect.right - menuWidth;
            let top = rect.bottom + 4;

            // Adjust if menu would go off left edge
            if (left < 0) {
                left = rect.left;
            }

            // Adjust if menu would go off right edge
            if (left + menuWidth > viewportWidth) {
                left = viewportWidth - menuWidth - 8;
            }

            // Adjust if menu would go off bottom edge
            if (top + menuHeight > viewportHeight) {
                top = rect.top - menuHeight - 4;
            }

            // Ensure menu doesn't go off left edge
            if (left < 0) {
                left = 8;
            }

            // Ensure menu doesn't go off top edge
            if (top < 0) {
                top = 8;
            }

            setMenuPosition({
                top,
                left,
            });
            setOpenMenuId(openMenuId === stockIndex ? null : stockIndex);
        }
    };

    const handleCloseMenu = () => {
        setOpenMenuId(null);
    };

    const handleAddToWatchlist = (stockIndex: number) => {
        const stock = stockData[stockIndex];
        setSelectedStockForWatchlist(stock.name);
        setIsWatchlistModalOpen(true);
    };

    return (
        <div className="w-full h-full bg-white border border-gray-200 rounded-lg flex flex-col overflow-hidden">
            {/* Header */}
            <div className="px-4 sm:px-6 py-4 flex items-center justify-between shrink-0 border-b-2 border-gray-200">
                <div className="flex items-center gap-2">
                    <LiveMarketIcon />
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900">Live Market</h3>
                </div>

                {/* Right Side - Search and Dropdowns */}
                <div className="flex items-center gap-3">
                    {/* Search Bar */}
                    <div className="hidden md:flex items-center bg-white border border-[#dadce0] rounded-full px-4">
                        <input
                            type="text"
                            placeholder="Search"
                            className="outline-none py-1 text-sm w-40 lg:w-56 bg-transparent text-[#80868B] placeholder:text-black"
                        />
                        <div className="self-stretch w-px bg-gray-200 mx-3" />
                        <SearchIcon />
                    </div>

                    {/* All Sectors Dropdown */}
                    <button
                        onClick={() => setSelectedSector(selectedSector === "All Sectors" ? "" : "All Sectors")}
                        className="px-3 py-1.5 border border-gray-200 rounded-full text-sm text-[#010409] hover:bg-gray-100 transition-colors flex items-center gap-2 cursor-pointer"
                    >
                        <span>{selectedSector}</span>
                        <ChevronDownIcon />
                    </button>

                    {/* 24H Dropdown */}
                    <button
                        onClick={() => setSelectedTimeframe(selectedTimeframe === "24H" ? "" : "24H")}
                        className="px-3 py-1.5 border border-gray-200 rounded-full text-sm text-[#010409] hover:bg-gray-100 transition-colors flex items-center gap-2 cursor-pointer"
                    >
                        <span>{selectedTimeframe}</span>
                        <ChevronDownIcon />
                    </button>
                </div>
            </div>

            {/* Table */}
            <div ref={tableContainerRef} className="flex-1 overflow-x-auto overflow-y-auto px-2 min-h-0 custom-scrollbar">
                <div className="relative">
                    <table className="w-full" style={{ borderCollapse: 'separate', borderSpacing: 0 }}>
                        {/* Table Header */}
                        <thead className="sticky top-0 z-10 bg-white">
                            <tr className="border-t-2 border-b-2 border-gray-200">
                                <th className="px-4 sm:px-6 py-4 text-left text-xs sm:text-sm font-medium text-[#8E95A6] bg-white">
                                    <div className="flex items-center gap-2">
                                        <span>Stock Name</span>
                                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M4.81039 6.75H13.1894C13.3377 6.75003 13.4827 6.79404 13.606 6.87645C13.7293 6.95886 13.8254 7.07598 13.8821 7.21301C13.9389 7.35003 13.9538 7.50081 13.9248 7.64627C13.8959 7.79174 13.8245 7.92536 13.7196 8.03025L9.53014 12.2197C9.38949 12.3603 9.19876 12.4393 8.99989 12.4393C8.80101 12.4393 8.61028 12.3603 8.46964 12.2197L4.28014 8.03025C4.17528 7.92536 4.10388 7.79174 4.07495 7.64627C4.04602 7.50081 4.06088 7.35003 4.11763 7.21301C4.17438 7.07598 4.27049 6.95886 4.39379 6.87645C4.5171 6.79404 4.66207 6.75003 4.81039 6.75Z" fill="#8E95A6" />
                                        </svg>

                                    </div>
                                </th>
                                <th className="px-4 sm:px-6 py-3 text-left text-xs sm:text-sm font-medium text-[#8E95A6] bg-white">LDCP</th>
                                <th className="px-4 sm:px-6 py-3 text-left text-xs sm:text-sm font-medium text-[#8E95A6] bg-white">OPEN</th>
                                <th className="px-4 sm:px-6 py-3 text-left text-xs sm:text-sm font-medium text-[#8E95A6] bg-white">HIGH</th>
                                <th className="px-4 sm:px-6 py-3 text-left text-xs sm:text-sm font-medium text-[#8E95A6] bg-white">LOW</th>
                                <th className="px-4 sm:px-6 py-3 text-left text-xs sm:text-sm font-medium text-[#8E95A6] bg-white">Current</th>
                                <th className="px-4 sm:px-6 py-3 text-left text-xs sm:text-sm font-medium text-[#8E95A6] bg-white">Volume</th>
                                <th className="px-4 sm:px-6 py-3 text-left text-xs sm:text-sm font-medium text-[#8E95A6] bg-white">Change</th>
                                <th className="px-4 sm:px-6 py-3 text-left text-xs sm:text-sm font-medium text-[#8E95A6] bg-white">Action</th>
                            </tr>
                        </thead>

                        {/* Table Body */}
                        <tbody className="divide-y divide-gray-200">
                            {stockData.map((stock, index) => (
                                <tr
                                    key={index}
                                    className={`${index % 2 === 0 ? 'bg-[#F8F9FA]' : 'bg-white'} hover:bg-gray-50 transition-colors`}
                                >
                                    <td className="px-4 sm:px-6 py-3">
                                        <div className="flex items-center gap-2 sm:gap-3">
                                            <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full overflow-hidden flex items-center justify-center shrink-0 [&>svg]:w-full [&>svg]:h-full [&>svg]:object-contain">
                                                {stock.icon}
                                            </div>
                                            <span className="text-sm font-medium text-gray-900">{stock.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-4 sm:px-6 py-3 text-sm text-gray-900">{stock.ldcp}</td>
                                    <td className="px-4 sm:px-6 py-3 text-sm text-gray-900">{stock.open}</td>
                                    <td className="px-4 sm:px-6 py-3 text-sm text-gray-900">{stock.high}</td>
                                    <td className="px-4 sm:px-6 py-3 text-sm text-gray-900">{stock.low}</td>
                                    <td className="px-4 sm:px-6 py-3 text-sm text-gray-900">{stock.current}</td>
                                    <td className="px-4 sm:px-6 py-3">
                                        <div className="flex items-center gap-1">
                                            <UpArrowIcon />
                                            <span className="text-sm font-medium text-[#34C759]">{stock.volume}</span>
                                        </div>
                                    </td>
                                    <td className="px-4 sm:px-6 py-3 text-sm text-gray-900">{stock.change}</td>
                                    <td className="px-4 sm:px-6 py-3 relative">
                                        <button
                                            ref={(el) => {
                                                buttonRefs.current[index] = el;
                                            }}
                                            onClick={(e) => handleMenuClick(index, e)}
                                            className="p-1 hover:bg-gray-100 rounded transition-colors cursor-pointer"
                                        >
                                            <MoreIcon />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Render menu in portal (outside scrolling container) */}
            {mounted && openMenuId !== null && typeof window !== "undefined" && createPortal(
                <ActionMenu
                    isOpen={true}
                    onClose={handleCloseMenu}
                    position={menuPosition}
                    onAddToWatchlist={() => handleAddToWatchlist(openMenuId)}
                />,
                document.body
            )}

            {/* Add to Watchlist Modal */}
            <AddToWatchlistModal
                isOpen={isWatchlistModalOpen}
                onClose={() => {
                    setIsWatchlistModalOpen(false);
                    setSelectedStockForWatchlist("");
                }}
                stockName={selectedStockForWatchlist}
            />
        </div>
    );
}

