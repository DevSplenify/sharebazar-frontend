"use client";

import React from "react";
import { PodcastSvg } from "../../Svgs/Platform/PlatformSvg";
import PodcastCard from "../../Bazar-Podcasts/PodcastCard";
import ChallengeCard from "../../Competitions/ChallengeCard";




export default function BazarCompetitions() {
    // Set end date for countdown
    // Calculate 5 hours, 3 minutes, and 2 seconds from now for dynamic timer
    // Replace with actual challenge end date: new Date("2025-09-30T23:59:59")
    const endDate = new Date();
    endDate.setHours(endDate.getHours() + 5);
    endDate.setMinutes(endDate.getMinutes() + 3);
    endDate.setSeconds(endDate.getSeconds() + 2);

    return (
        <div className="w-full bg-white pb-4 h-full rounded-b-2xl">
            <div className="w-full flex flex-col px-4 h-auto mx-auto pt-8">


                {/* Main Content - Single Card Container with Gray Background */}
                <div className="rounded-[16px] sm:rounded-2xl bg-[#f8f9fa] border border-gray-200 p-4 sm:p-5 md:p-6 lg:p-8">

                    <div className="flex flex-col lg:flex-row gap-4 sm:gap-5 md:gap-6">


                        <div className="w-full lg:w-1/2 rounded-[16px] sm:rounded-[20px] p-4 sm:p-5 md:p-6 lg:p-8 relative flex flex-col">
                            {/* New Badge */}
                            <div className="mb-4 sm:mb-5 md:mb-6">
                                <span className="inline-block px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 rounded-full border border-gray-400 bg-white text-gray-700 text-[10px] sm:text-xs md:text-sm font-bold whitespace-nowrap">
                                    New
                                </span>
                            </div>

                            {/* Content */}
                            <div className="flex-1 flex flex-col">
                                <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold mb-2 sm:mb-3 md:mb-4 leading-tight text-left">
                                    <span className="text-primary text-lg">Bazaar Compeitions </span> <span className="text-gray-900 text-lg font-bold">– Instant Answers.</span>
                                    <br />
                                    <span className="text-gray-900 text-lg font-bold">Where Traders Become Champions</span>
                                </h3>
                                <p className="text-[#80868B] text-xs sm:text-sm md:text-base leading-relaxed text-left">
                                    Bazaar Competitions are designed to help you learn, grow, and trade smarter through every challenge you take on. Each competition gives you the chance to analyze markets, refine strategies, and compete with confidence.
                                </p>
                            </div>
                        </div>

                        <div className="w-full lg:w-1/2">
                            <ChallengeCard
                                title="September 2025 Monthly Challenge"
                                endDate={endDate}
                            />
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}
