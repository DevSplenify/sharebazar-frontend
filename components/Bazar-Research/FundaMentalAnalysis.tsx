"use client";

import React, { useState } from "react";
import { CNERGYIcon } from "@components/Svgs/StockName/StockName";

// Dropdown Arrow Icon
const ChevronDownIcon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5 7.5L10 12.5L15 7.5" stroke="#010409" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

// Arrow Right Icon
const ArrowRightIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14.4305 18.8211C14.6205 18.8211 14.8105 18.7511 14.9605 18.6011L21.0305 12.5311C21.3205 12.2411 21.3205 11.7611 21.0305 11.4711L14.9605 5.40109C14.6705 5.11109 14.1905 5.11109 13.9005 5.40109C13.6105 5.69109 13.6105 6.17109 13.9005 6.46109L19.4405 12.0011L13.9005 17.5411C13.6105 17.8311 13.6105 18.3111 13.9005 18.6011C14.0405 18.7511 14.2405 18.8211 14.4305 18.8211Z" fill="white" />
        <path d="M3.50008 12.75H20.3301C20.7401 12.75 21.0801 12.41 21.0801 12C21.0801 11.59 20.7401 11.25 20.3301 11.25H3.50008C3.09008 11.25 2.75008 11.59 2.75008 12C2.75008 12.41 3.09008 12.75 3.50008 12.75Z" fill="white" />
    </svg>

);

// Up Arrow Icon for Strengths
const UpArrowIcon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 15.8333V4.16667M10 4.16667L4.16667 10M10 4.16667L15.8333 10" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

// Down Arrow Icon for Weaknesses
const DownArrowIcon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 4.16667V15.8333M10 15.8333L15.8333 10M10 15.8333L4.16667 10" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

// Trend Up Icon
const TrendUpIcon = () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fill-rule="evenodd" clip-rule="evenodd" d="M6.75 5.0625C6.43934 5.0625 6.1875 4.81066 6.1875 4.5C6.1875 4.18934 6.43934 3.9375 6.75 3.9375H13.5C13.8107 3.9375 14.0625 4.18934 14.0625 4.5V11.25C14.0625 11.5607 13.8107 11.8125 13.5 11.8125C13.1893 11.8125 12.9375 11.5607 12.9375 11.25V5.85799L4.89775 13.8977C4.67808 14.1174 4.32192 14.1174 4.10225 13.8977C3.88258 13.6781 3.88258 13.3219 4.10225 13.1023L12.142 5.0625H6.75Z" fill="#34C759" />
    </svg>

);

export default function FundaMentalAnalysis() {
    const [marketSentiment, setMarketSentiment] = useState("");

    return (
        <div className="w-full flex flex-col lg:flex-row items-start gap-6 px-4 sm:px-6 pb-4">
            {/* Left Panel - Select Stock */}
            <div className="w-full lg:w-[420px] lg:shrink-0 bg-white rounded-2xl p-3 border border-gray-200">
                {/* Header */}
                <h2 className="text-base font-semibold text-gray-900 mb-4">Select Stock</h2>

                {/* Dropdown */}
                <div className="relative mb-6">
                    <button
                        type="button"
                        className="w-full flex items-center gap-3 px-4 py-3 h-[44px] border-2 border-gray-300 rounded-lg bg-[#f8f9fa] hover:border-gray-400 transition-colors cursor-pointer"
                    >
                        <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0">
                            <CNERGYIcon />
                        </div>
                        <span className="flex-1 text-sm text-gray-900 text-left">Cnergyico PK Limited</span>
                        <ChevronDownIcon />
                    </button>
                </div>

                {/* Financial Data Label */}
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Financial Data / News Context</h3>

                {/* Text Area */}
                <div className="mb-6">
                    <div className="border border-gray-200 rounded-xl p-4 min-h-[280px] bg-white">
                        <div className="flex items-center">
                            <span className="text-sm text-[#010409] font-semibold">Market Setiment</span>
                            <span className="ml-1 w-0.5 h-5 bg-purple-600 animate-pulse"></span>
                        </div>
                        <textarea
                            value={marketSentiment}
                            onChange={(e) => setMarketSentiment(e.target.value)}
                            className="w-full h-[240px] mt-2 outline-none resize-none text-sm text-gray-700 placeholder:text-gray-400"
                            placeholder=""
                        />
                    </div>
                </div>

                {/* Generate Button */}
                <button className="w-full bg-[#7C3AED] hover:bg-[#6D28D9] text-sm text-white py-2 rounded-full flex items-center justify-center gap-2 transition-colors font-medium">
                    <span>Generate Analysis</span>
                    <ArrowRightIcon />
                </button>
            </div>

            {/* Right Panel - Results */}
            <div className="w-full lg:flex-1 lg:min-w-0 bg-white rounded-2xl p-3  border border-gray-200">
                {/* Results Header */}
                <h2 className="text-xl font-semibold text-gray-900 mb-5">Results</h2>

                {/* Stock Info Row */}
                <div className="flex items-center justify-between mb-6 bg-[#F9FAFB] rounded-xl py-4 px-4 border border-gray-100">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0">
                            <CNERGYIcon />
                        </div>
                        <span className="text-lg font-semibold text-gray-900">CNERGY</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="text-right">
                            <div className="text-lg font-semibold text-gray-900">851,041,032,700</div>
                            <div className="text-xs text-gray-500">As of Oct 03, 2025 - 4:50 PM</div>
                        </div>
                        <div className="flex items-center text-[#34C759] font-medium">
                            <TrendUpIcon />
                            <span className="text-sm">+4.56%</span>
                        </div>
                    </div>
                </div>

                {/* Executive Summary */}
                <div className="mb-5">
                    <h3 className="text-base font-semibold text-gray-900 mb-3">Executive Summary</h3>
                    <div className="bg-[#F9FAFB] rounded-xl p-4 border-2 border-[#E8EAED]">
                        <p className="text-sm text-[#010409] leading-relaxed">
                            Cynergy PK Limited has shown a positive market sentiment recently, with investors expressing
                            confidence in its growth potential. The stock has experienced a steady increase in value, driven
                            by strong quarterly earnings and strategic partnerships. Analysts are optimistic about the
                            company's future, citing its innovative product line and expanding market presence as key
                            factors for continued success.
                        </p>
                    </div>
                </div>

                {/* Strengths */}
                <div className="mb-5">
                <div className="bg-[linear-gradient(to_right,rgba(255,255,255,0)_0%,rgba(4,254,209,0.06)_100%)] rounded-xl px-2 py-4 border border-[#E8EAED]">
                <div className="flex items-center gap-2 mb-3">
                            <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
                                <rect width="30" height="30" rx="15" fill="#34C759" fill-opacity="0.15" />
                                <path d="M19.9111 13.1221C19.9901 13.2007 20.1262 13.2008 20.2051 13.1221C20.2839 13.0432 20.2838 12.9071 20.2051 12.8281L15.1465 7.76953C15.1038 7.72689 15.0536 7.7081 15 7.70801C14.9462 7.70801 14.8953 7.72679 14.8525 7.76953L9.79395 12.8281C9.71536 12.9071 9.71512 13.0432 9.79395 13.1221C9.87277 13.2009 10.0089 13.2007 10.0879 13.1221L14.7051 8.50488L15 8.21094L19.9111 13.1221Z" fill="#292D32" stroke="#34C759" stroke-width="0.833333" />
                                <path d="M15 22.29C15.1115 22.29 15.208 22.1936 15.208 22.082V8.05664C15.2078 7.94526 15.1114 7.84863 15 7.84863C14.8886 7.84863 14.7922 7.94526 14.792 8.05664V22.082C14.792 22.1936 14.8885 22.29 15 22.29Z" fill="#292D32" stroke="#34C759" stroke-width="0.833333" />
                            </svg>
                            <h4 className="text-base font-semibold text-gray-900">Strengths</h4>
                        </div>
                        <ul className="space-y-2 list-none pl-3">
                            <li className="flex items-start">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 shrink-0 mr-2"></span>
                                <span className="text-sm text-gray-700">Trend-following with capped positions sizes.</span>
                            </li>
                            <li className="flex items-start">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 shrink-0 mr-2"></span>
                                <span className="text-sm text-gray-700">Maintains a reasonable cash buffer.</span>
                            </li>
                            <li className="flex items-start">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 shrink-0 mr-2"></span>
                                <span className="text-sm text-gray-700">Aims for smoother equity curve.</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Weaknesses */}
                <div>
                <div className="bg-[linear-gradient(83deg,rgba(255,255,255,0.08)_0%,rgba(254,4,4,0.08)_100%)] rounded-xl px-2 p-4 border border-[#E8EAED]">
                <div className="flex items-center gap-2 mb-3">
                            <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
                                <rect width="30" height="30" rx="15" fill="#FF383C" fill-opacity="0.1" />
                                <path d="M19.9111 16.8779C19.9901 16.7993 20.1262 16.7992 20.2051 16.8779C20.2839 16.9568 20.2838 17.0929 20.2051 17.1719L15.1465 22.2305C15.1038 22.2731 15.0536 22.2919 15 22.292C14.9462 22.292 14.8953 22.2732 14.8525 22.2305L9.79395 17.1719C9.71536 17.0929 9.71512 16.9568 9.79395 16.8779C9.87277 16.7991 10.0089 16.7993 10.0879 16.8779L14.7051 21.4951L15 21.7891L19.9111 16.8779Z" fill="#292D32" stroke="#FF383C" stroke-width="0.833333" />
                                <path d="M15 7.70996C15.1115 7.70996 15.208 7.80642 15.208 7.91797V21.9434C15.2078 22.0547 15.1114 22.1514 15 22.1514C14.8886 22.1514 14.7922 22.0547 14.792 21.9434V7.91797C14.792 7.80642 14.8885 7.70996 15 7.70996Z" fill="#292D32" stroke="#FF383C" stroke-width="0.833333" />
                            </svg>
                            <h4 className="text-base font-semibold text-gray-900">Weaknesses</h4>
                        </div>
                        <ul className="space-y-2 list-none pl-3">
                            <li className="flex items-start">
                                <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0 mr-2"></span>
                                <span className="text-sm text-gray-700">Short-term momentum & breakout entries.</span>
                            </li>
                            <li className="flex items-start">
                                <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0 mr-2"></span>
                                <span className="text-sm text-gray-700">Higher max positions size & turnover</span>
                            </li>
                            <li className="flex items-start">
                                <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0 mr-2"></span>
                                <span className="text-sm text-gray-700">Tight stop-loss with aggressive profit targets.</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}