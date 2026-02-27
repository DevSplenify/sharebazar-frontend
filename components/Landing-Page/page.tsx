"use client";

import { useState } from "react";
import { BgSvg, DarkBgSvg, LightModeBgMobile, DarkModeMobile } from "./Svgs/Svg";
import NavBar from "./NavBar/page";
import StockTickerMarquee from "@components/Trading/Trading-View/Stocktickermarquee";
import HeroSection from "./HeroSection/page";
import TradeSmarter from "./Trade-Smarter/Home";
import MarketPodcasts from "./MarketPodcasts/Home";
import ToolKit from "./ToolKit/Home";
import TradeAnyWhereSection from "./TradeAnyWhere/Home";
import Action from "./Action/Home";
import CardSection from "./CardSection/Home";
import ShareHolderSection from "./ShareHolder/Home";
import TrustedByExperts from "./TrustedByExperts/Home";
import StopGuessing from "./StopGuessing/Home";
import Questionaire from "./Questionaire/Home";
import ShareBazarOperates from "./ShareBazarOperates/Home";
import BlogUpdates from "./BlogUpdates/Home";
import Footer from "./Footer/Home";

export default function LandingPage() {
    const [isDark, setIsDark] = useState(false);
    const [activeLink, setActiveLink] = useState("Home");

    return (
        <div className="relative min-h-screen w-full overflow-hidden">

            {/* Background SVG — mobile uses dedicated 360×15878 SVG, desktop uses full-width */}
            <div className="absolute top-0 left-0 -z-10 pointer-events-none w-full">
                {isDark
                    ? <>
                        <DarkBgSvg className="hidden md:block w-full h-auto" />
                        <div className="block md:hidden w-full [&_svg]:w-full [&_svg]:h-auto"><DarkModeMobile /></div>
                      </>
                    : <>
                        <BgSvg className="hidden md:block w-full h-auto" />
                        <div className="block md:hidden w-full [&_svg]:w-full [&_svg]:h-auto"><LightModeBgMobile /></div>
                      </>
                }
            </div>

            {/* Navbar */}
            <NavBar
                isDark={isDark}
                setIsDark={setIsDark}
                activeLink={activeLink}
                setActiveLink={setActiveLink}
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
                <TradeAnyWhereSection isDark={isDark} />

                {/* Action / Demo Section */}
                <Action isDark={isDark} />

                  {/* Card Section */}
                <CardSection isDark={isDark} />

                {/* Trusted By Experts Section */}

                {/* ShareHolder / Filter Section */}
                <ShareHolderSection isDark={isDark} />
                <TrustedByExperts isDark={isDark} />

                {/* Stop Guessing Section */}
                <StopGuessing isDark={isDark} />

                {/* Questionaire Section */}
                <Questionaire isDark={isDark} />

                {/* ShareBazar Operates Section */}
                <ShareBazarOperates isDark={isDark} />

                {/* Blog Updates Section */}
                <BlogUpdates isDark={isDark} />

                {/* Footer */}
                <Footer isDark={isDark} />

            </div>

        </div>
    );
}
