"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import TimelineOverviewCard from "./TimelineOverviewCard";
import TimelineSection from "./TimelineSection";
import AnnouncementsList from "./AnnouncementsList";
import FloatingAIButton from "@components/DashBoard/BazarMap/FloatingAIButton";
import PageHeader from "@components/Layout/PageHeader";

export default function Home() {
    const pathname = usePathname();
    const [chevronState, setChevronState] = useState<{ isAtBottom: boolean; showChevron: boolean; handleClick: () => void } | null>(null);

    // Map route to filter category
    const getActiveFilter = () => {
        // Check for base route or /all route
        if (pathname === "/bazar-announcements" || pathname === "/bazar-announcements/all") {
            return "All Announcements";
        }
        // Check for financial route (handle both variations)
        if (pathname === "/announcements/financial" || pathname === "/bazar-announcements/financial") {
            return "Financial Results";
        }
        // Check for board meetings
        if (pathname === "/bazar-announcements/board") {
            return "Board Meetings";
        }
        // Check for shareholder meetings
        if (pathname === "/bazar-announcements/shareholder") {
            return "Shareholder Meetings";
        }
        // Check for payouts
        if (pathname === "/bazar-announcements/payouts") {
            return "Payouts";
        }
        // Default to All Announcements
        return "All Announcements";
    };

    return (
        <div className="w-full h-screen bg-white flex flex-col px-6 py-4">
            <div className="max-w-auto mx-auto w-full h-full flex flex-col">
                {/* Title */}
                <PageHeader title="Bazaar Announcements"  />

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0 relative" >
                    {/* Left Panel - Timeline (1/3 width) */}
                    <div className="lg:col-span-1 bg-[#F5F5F5] border border-gray-200 rounded-lg p-4 flex flex-col h-full overflow-hidden ">
                        {/* Timeline Overview Card */}
                        <TimelineOverviewCard />

                        {/* Timeline Section */}
                        <TimelineSection onChevronStateChange={setChevronState} />

                        {/* Chevron Button - Floating at bottom center, overlaying both components */}
                        {chevronState?.showChevron && (
                            <div className="absolute bottom-0 left-56 transform -translate-x-1/2 translate-y-1/2 pointer-events-auto z-50">
                                <button
                                    onClick={chevronState.handleClick}
                                    className="flex items-center justify-center"
                                    aria-label={chevronState.isAtBottom ? "Scroll to top" : "Scroll down"}
                                >
                                    {chevronState.isAtBottom ? (
                                        <svg width="68" height="68" viewBox="0 0 68 68" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <g filter="url(#filter0_d_491_34681_up)">
                                                <rect x="11.6992" y="9.69922" width="44" height="44" rx="22" fill="white" shape-rendering="crispEdges"/>
                                                <rect x="12.1992" y="10.1992" width="43" height="43" rx="21.5" stroke="#DADCE0" shape-rendering="crispEdges"/>
                                                <path d="M33.6988 31.5002C32.9988 31.5002 32.2987 31.7702 31.7687 32.3002L25.2488 38.8202C24.9588 39.1102 24.9588 39.5902 25.2488 39.8802C25.5387 40.1702 26.0188 40.1702 26.3088 39.8802L32.8288 33.3602C33.3088 32.8802 34.0888 32.8802 34.5688 33.3602L41.0887 39.8802C41.3787 40.1702 41.8587 40.1702 42.1488 39.8802C42.4388 39.5902 42.4388 39.1102 42.1488 38.8202L35.6288 32.3002C35.0988 31.7702 34.3988 31.5002 33.6988 31.5002Z" fill="#010409"/>
                                            </g>
                                            <defs>
                                                <filter id="filter0_d_491_34681_up" x="-0.000781059" y="-0.000781059" width="67.4" height="67.4" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                                                    <feFlood flood-opacity="0" result="BackgroundImageFix"/>
                                                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                                                    <feOffset dy="2"/>
                                                    <feGaussianBlur stdDeviation="5.85"/>
                                                    <feComposite in2="hardAlpha" operator="out"/>
                                                    <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"/>
                                                    <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_491_34681"/>
                                                    <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_491_34681" result="shape"/>
                                                </filter>
                                            </defs>
                                        </svg>
                                    ) : (
                                        <svg width="68" height="68" viewBox="0 0 68 68" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <g filter="url(#filter0_d_491_34681)">
                                                <rect x="11.6992" y="9.69922" width="44" height="44" rx="22" fill="white" shape-rendering="crispEdges"/>
                                                <rect x="12.1992" y="10.1992" width="43" height="43" rx="21.5" stroke="#DADCE0" shape-rendering="crispEdges"/>
                                                <path d="M33.6988 36.4998C32.9988 36.4998 32.2987 36.2298 31.7687 35.6998L25.2488 29.1798C24.9588 28.8898 24.9588 28.4098 25.2488 28.1198C25.5387 27.8298 26.0188 27.8298 26.3088 28.1198L32.8288 34.6398C33.3088 35.1198 34.0888 35.1198 34.5688 34.6398L41.0887 28.1198C41.3787 27.8298 41.8587 27.8298 42.1488 28.1198C42.4388 28.4098 42.4388 28.8898 42.1488 29.1798L35.6288 35.6998C35.0988 36.2298 34.3988 36.4998 33.6988 36.4998Z" fill="#010409"/>
                                            </g>
                                            <defs>
                                                <filter id="filter0_d_491_34681" x="-0.000781059" y="-0.000781059" width="67.4" height="67.4" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                                                    <feFlood flood-opacity="0" result="BackgroundImageFix"/>
                                                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                                                    <feOffset dy="2"/>
                                                    <feGaussianBlur stdDeviation="5.85"/>
                                                    <feComposite in2="hardAlpha" operator="out"/>
                                                    <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"/>
                                                    <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_491_34681"/>
                                                    <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_491_34681" result="shape"/>
                                                </filter>
                                            </defs>
                                        </svg>
                                    )}
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Right Panel - Announcements List (2/3 width) */}
                    <div className="lg:col-span-2 border border-gray-200 rounded-lg p-4 flex flex-col h-full overflow-hidden">
                        {getActiveFilter() !== "Financial Results" && (
                            <div className="mb-4 shrink-0">
                                <h2 className="text-xl font-bold text-gray-900">Announcements List</h2>
                            </div>
                        )}
                        <div className="flex-1 min-h-0 overflow-hidden">
                            <AnnouncementsList activeFilter={getActiveFilter()} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Floating AI Button */}
            <FloatingAIButton />
        </div>
    );
}

