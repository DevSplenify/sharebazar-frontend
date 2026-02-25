"use client";

import { TradeAnyWhere, TradeAnyWhereDark } from "@components/Landing-Page/Svgs/Svg";

interface TradeAnyWhereProps { isDark?: boolean; }

export default function TradeAnyWhereSection({ isDark = false }: TradeAnyWhereProps) {
    return (
        <section className="relative z-10 px-4 md:px-6 lg:px-10 xl:px-16 py-16 md:py-20">
            <div className="max-w-7xl mx-auto flex flex-col items-center">

                {/* Heading */}
                <div className="text-center mb-12">
                    <h2 className={`text-[26px] md:text-4xl lg:text-[44px] font-bold leading-tight ${isDark ? "text-white" : "text-[#0F0F0F]"}`}>
                        Trade Anywhere, Anytime
                    </h2>
                    <p className={`mt-4 text-sm md:text-base leading-relaxed mx-auto max-w-md ${isDark ? "text-[#A0A0A0]" : "text-[#555555]"}`}>
                        Use the Share Bazaar app to track stocks, learn, and stay<br className="hidden md:block" />
                        connected to the market on the go.
                    </p>
                </div>

                {/* Phone SVG */}
                <div className="w-full  [&_svg]:w-full [&_svg]:h-auto">
                    {isDark ? <TradeAnyWhereDark /> : <TradeAnyWhere />}
                </div>

            </div>
        </section>
    );
}
