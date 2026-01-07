"use client";

import React from "react";
import { GoldIcon, BronzeIcon, SilverIcon } from "@components/DashBoard/GainersAndDecliners/Icons";

interface LeaderboardEntry {
    ranking: string;
    name: string;
    isYou?: boolean;
    country: string;
    countryCode: string;
    trades: number;
    winRatio: string;
    gain: string;
    medal?: "gold" | "silver" | "bronze" | null;
}

interface LeaderboardTableProps {
    entries: LeaderboardEntry[];
}

// Medal icon component with proper size control
const MedalIcon = ({ type }: { type: "gold" | "silver" | "bronze" }) => {
    return (
        <div className="w-6 h-6 flex-shrink-0" style={{ width: '16px', height: '16px' }}>
            <div className="[&>svg]:w-full [&>svg]:h-full">
                {type === "gold" && <GoldIcon />}
                {type === "silver" && <SilverIcon />}
                {type === "bronze" && <BronzeIcon />}
            </div>
        </div>
    );
};

// Country flag component with circular design
const CountryFlag = ({ code }: { code: string }) => {
    const flags: { [key: string]: React.ReactNode } = {
        IN: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="12" fill="#F0F0F0"/>
                <path d="M12 0C18.6274 0 24 5.37258 24 12H0C0 5.37258 5.37258 0 12 0Z" fill="#FF9933"/>
                <path d="M12 24C5.37258 24 0 18.6274 0 12H24C24 18.6274 18.6274 24 12 24Z" fill="#138808"/>
                <circle cx="12" cy="12" r="3" fill="#000080"/>
            </svg>
        ),
        CN: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="12" fill="#DE2910"/>
                <path d="M6 6L7.5 10.5L4 8H9L5.5 10.5L6 6Z" fill="#FFDE00"/>
            </svg>
        ),
        US: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="12" fill="#F0F0F0"/>
                <path d="M0 4H24V6H0V4ZM0 8H24V10H0V8ZM0 14H24V16H0V14ZM0 18H24V20H0V18Z" fill="#D80027"/>
                <rect x="0" y="0" width="12" height="12" fill="#2E52B2"/>
            </svg>
        ),
        ID: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="12" fill="#F0F0F0"/>
                <path d="M12 0C18.6274 0 24 5.37258 24 12H0C0 5.37258 5.37258 0 12 0Z" fill="#CE1126"/>
            </svg>
        ),
        PK: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="12" fill="#01411C"/>
                <rect x="0" y="0" width="6" height="24" fill="#FFFFFF"/>
                <circle cx="14" cy="12" r="4" fill="#FFFFFF"/>
                <circle cx="15" cy="12" r="3" fill="#01411C"/>
            </svg>
        ),
        BR: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="12" fill="#009739"/>
                <path d="M12 4L22 12L12 20L2 12L12 4Z" fill="#FEDD00"/>
                <circle cx="12" cy="12" r="4" fill="#002776"/>
            </svg>
        ),
    };
    
    return <div className="w-6 h-6 flex-shrink-0">{flags[code] || null}</div>;
};

export default function LeaderboardTable({ entries }: LeaderboardTableProps) {
    return (
        <div className="w-full h-full bg-white rounded-lg border border-gray-200 overflow-hidden flex flex-col">
            <div className="overflow-x-auto flex-1">
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-gray-200">
                            <th className="text-left py-4 px-4 text-sm font-normal text-gray-500">Ranking</th>
                            <th className="text-left py-4 px-4 text-sm font-normal text-gray-500">Name</th>
                            <th className="text-left py-4 px-4 text-sm font-normal text-gray-500">Country</th>
                            <th className="text-left py-4 px-4 text-sm font-normal text-gray-500">Trades</th>
                            <th className="text-left py-4 px-4 text-sm font-normal text-gray-500">Win Ratio</th>
                            <th className="text-left py-4 px-4 text-sm font-normal text-gray-500">Gain</th>
                        </tr>
                    </thead>
                    <tbody>
                        {entries.map((entry, index) => (
                            <tr
                                key={index}
                                className={`border-b border-gray-100 ${entry.isYou ? "bg-[#f8f9fa]" : "bg-white"}`}
                            >
                                <td className="py-4 px-4 text-sm font-semibold text-gray-900">{entry.ranking}</td>
                                <td className="py-4 px-4">
                                    <div className="flex items-center gap-2">
                                        {entry.medal ? (
                                            <MedalIcon type={entry.medal} />
                                        ) : (
                                            <div className="w-6 h-6 flex-shrink-0" />
                                        )}
                                        <span className="text-sm text-gray-900">
                                            {entry.isYou ? "(You)" : entry.name}
                                        </span>
                                    </div>
                                </td>
                                <td className="py-4 px-4">
                                    <div className="flex items-center gap-2">
                                        <CountryFlag code={entry.countryCode} />
                                        <span className="text-sm text-gray-700">{entry.country}</span>
                                    </div>
                                </td>
                                <td className="py-4 px-4 text-sm text-gray-700">{entry.trades}</td>
                                <td className="py-4 px-4 text-sm text-gray-700">{entry.winRatio}</td>
                                <td className="py-4 px-4 text-sm font-semibold text-gray-900">{entry.gain}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}