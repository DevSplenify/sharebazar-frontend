"use client";

import React from "react";
import { GoldIcon, BronzeIcon, SilverIcon } from "@components/DashBoard/GainersAndDecliners/Icons";

interface TopPerformersProps {
    gold: { rank: number; name: string };
    silver: { rank: number; name: string };
    bronze: { rank: number; name: string };
}

export default function TopPerformers({ gold, silver, bronze }: TopPerformersProps) {
    return (
        <div 
            className="w-full rounded-lg relative overflow-hidden min-h-[120px]"
            style={{ 
                background: 'linear-gradient(to top, white 70.98%, #D2DDFF 100%)',
                borderRadius: '8px'
            }}
        >
            {/* Content */}
            <div className="relative z-10 w-full flex items-start justify-between gap-2 pt-0 pb-4 px-4">
                {/* Silver Medal (Left) */}
                <div className="flex flex-col items-center gap-2 flex-1 pt-0">
                    <div className="relative">
                       <SilverIcon/>
                    </div>
                    <div className="text-center">
                        <p className="text-xs font-semibold text-[#010409]">{silver.rank}</p>
                        <p className="text-xs font-bold text-[#010409]">{silver.name}</p>
                    </div>
                </div>

                {/* Gold Medal (Center) */}
                <div className="flex flex-col items-center gap-2 flex-1 pt-0">
                    <div className="relative">
                        <GoldIcon/>
                    </div>
                    <div className="text-center">
                        <p className="text-sm font-base text-primary">{gold.rank}</p>
                        <p className="text-sm font-bold text-primary">{gold.name}</p>
                    </div>
                </div>

                {/* Bronze Medal (Right) */}
                <div className="flex flex-col items-center gap-2 flex-1 pt-0">
                    <div className="relative">
                      <BronzeIcon/>
                    </div>
                    <div className="text-center">
                        <p className="text-xs font-base text-[#010409]">{bronze.rank}</p>
                        <p className="text-xs text-[#010409] font-bold">{bronze.name}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}