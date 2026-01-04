"use client";

import React from "react";

interface EquityProfileData {
    marketCap: string;
    shares: string;
    freeFloatPrice: string;
    freeFloatPercent: string;
}

export default function EquityProfile() {
    const equityData: EquityProfileData = {
        marketCap: "851,041,032,700",
        shares: "851,041,032,700",
        freeFloatPrice: "851,041",
        freeFloatPercent: "25.00%",
    };

    return (
        <div className="w-full bg-white rounded-lg p-6 border border-gray-200">
            {/* Equity Profile Header */}
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Equity Profile</h3>

            {/* Stats Grid */}
            <div className="grid grid-cols-4 gap-8">
                {/* Market Cap */}
                <div>
                    <p className="text-sm text-gray-400 mb-2">Market Cap</p>
                    <p className="text-base font-semibold text-gray-900">{equityData.marketCap}</p>
                </div>

                {/* Shares */}
                <div>
                    <p className="text-sm text-gray-400 mb-2">Shares</p>
                    <p className="text-base font-semibold text-gray-900">{equityData.shares}</p>
                </div>

                {/* Free Float Price */}
                <div>
                    <p className="text-sm text-gray-400 mb-2">Free Float Price</p>
                    <p className="text-base font-semibold text-gray-900">{equityData.freeFloatPrice}</p>
                </div>

                {/* Free Float % */}
                <div>
                    <p className="text-sm text-gray-400 mb-2">Free Float %</p>
                    <p className="text-base font-semibold text-gray-900">{equityData.freeFloatPercent}</p>
                </div>
            </div>
        </div>
    );
}