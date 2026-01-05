"use client";

import React from "react";
import Image from "next/image";

interface AccountStatsData {
    accountBalance: string;
    equity: string;
    realizedPL: string;
    unrealizedPL: string;
    accountMargins: string;
    availableFunds: string;
    ordersMargin: string;
}

interface AccountStatsBarProps {
    username?: string;
    avatar?: string;
    data?: AccountStatsData;
}

export default function AccountStatsBar({
    username = "user123@username",
    avatar = "/user.png",
    data = {
        accountBalance: "100,00.00",
        equity: "100,00.00",
        realizedPL: "0.00",
        unrealizedPL: "0.00",
        accountMargins: "0.00",
        availableFunds: "0.00",
        ordersMargin: "0.00",
    },
}: AccountStatsBarProps) {
    const stats = [
        { label: "Account Balance", value: data.accountBalance },
        { label: "Equity", value: data.equity },
        { label: "Realized P/L", value: data.realizedPL },
        { label: "Unrealized P/L", value: data.unrealizedPL },
        { label: "Account Margins", value: data.accountMargins },
        { label: "Available Funds", value: data.availableFunds },
        { label: "Orders Margin", value: data.ordersMargin },
    ];

    return (
        <div className="w-full bg-white pr-3 py-4">
            <div className="flex items-center justify-between">
                {/* Left - Account Info */}
                <div className="flex items-center bg-[#F8F9FA] rounded-full pl-1 pr-6  py-1 gap-3 shrink-0">
                    {/* Avatar */}
                    <div className="w-10 h-10 rounded-full overflow-hidden shrink-0">
                        <Image
                            src={avatar}
                            alt={username}
                            width={30}
                            height={30}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    {/* Account Label */}
                    <span className="text-sm font-medium text-gray-900">
                        Account : {username}
                    </span>
                </div>

                {/* Right - Stats */}
                <div className="flex items-center gap-8">
                    {stats.map((stat, index) => (
                        <div key={index} className="flex flex-col">
                            <span className="text-xs text-[#010409] mb-1">{stat.label}</span>
                            <span className="text-sm  text-[#5F6368]">{stat.value}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}