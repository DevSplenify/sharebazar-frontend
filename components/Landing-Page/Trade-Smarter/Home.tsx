"use client";

import { BazarAiPromptIcon, LiveIndexCardIcon } from "@components/Landing-Page/Svgs/Svg";
import { BazarAiPromptIconDark, LiveIndexCardIconDark } from "@components/Landing-Page/Svgs/Svg";

interface TradeSmarterProps {
    isDark?: boolean;
}

export default function TradeSmarter({ isDark = false }: TradeSmarterProps) {
    return (
        <section className="relative z-10 px-4 md:px-6 lg:px-10 xl:px-16 pt-16">

            {/* Heading */}
            <div className="text-center mb-12 max-w-7xl mx-auto">
                <h2 className={`text-[26px] md:text-4xl lg:text-[44px] font-bold leading-tight ${isDark ? "text-white" : "text-[#0F0F0F]"}`}>
                    <span className="block">Everything You Need to</span>
                    <span className="block pl-8 md:pl-0">Trade Smarter</span>
                </h2>
                <p className={`mt-4 text-sm md:text-base leading-relaxed mx-auto ${isDark ? "text-[#A0A0A0]" : "text-[#555555]"}`}>
                    From Bazaar AI insights to real-time market data, daily podcasts, and our mobile app —<br className="hidden md:block" />
                    Share Bazaar keeps you ahead of the market.
                </p>
            </div>

            {/* Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-7xl mx-auto">
                <div className="w-full">
                    {isDark ? <BazarAiPromptIconDark /> : <BazarAiPromptIcon />}
                </div>
                <div className="w-full">
                    {isDark ? <LiveIndexCardIconDark /> : <LiveIndexCardIcon />}
                </div>
            </div>
        </section>
    );
}
