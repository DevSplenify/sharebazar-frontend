"use client";

import { useState } from "react";
import { BgSvg, DarkBgSvg } from "./Svgs/Svg";
import NavBar from "./NavBar/page";
import StockTickerMarquee from "@components/Trading/Trading-View/Stocktickermarquee";
import HeroSection from "./HeroSection/page";
import TradeSmarter from "./Trade-Smarter/Home";
import MarketPodcasts from "./MarketPodcasts/Home";
import ToolKit from "./ToolKit/Home";
import TradeAnyWhereSection from "./TradeAnyWhere/Home";

export default function LandingPage() {
    const [isDark, setIsDark] = useState(false);
    const [activeLink, setActiveLink] = useState("Home");
    const [lang, setLang] = useState<"en" | "ur">("en");

    return (
        <div className="relative min-h-screen w-full">

            {/* Background SVG — 200% on mobile so gradient blobs are visible, full width on desktop */}
            <div className="absolute inset-0 -z-10 overflow-hidden">
                {isDark
                    ? <DarkBgSvg className="w-[200%] lg:w-full max-w-none h-auto block" />
                    : <BgSvg className="w-[200%] lg:w-full max-w-none h-auto block" />
                }
            </div>

            {/* Navbar */}
            <NavBar
                isDark={isDark}
                setIsDark={setIsDark}
                activeLink={activeLink}
                setActiveLink={setActiveLink}
                lang={lang}
                setLang={setLang}
            />

            {/* Marquee — full width */}
            <div className="relative z-10 w-screen px-4 md:px-8">
                <StockTickerMarquee bg="bg-transparent" innerClassName="py-2.5" speed={20} />
            </div>

            {/* All page content */}
            <div className="w-full">

                {/* Hero Section */}
                <HeroSection isDark={isDark} />

                {/* Trade Smarter Section */}
                <TradeSmarter isDark={isDark} />

                {/* Market Podcasts Section */}
                <MarketPodcasts isDark={isDark} />

                {/* Toolkit Section */}
                <ToolKit isDark={isDark} />

                {/* Trade Anywhere Section */}
                {/* <TradeAnyWhereSection isDark={isDark} /> */}

                {/* Page Content */}
                <main className="relative z-10">
                    {/* Landing page sections go here */}
                </main>

            </div>

        </div>
    );
}
