"use client";

import { DailyAIMarket, DailyAIMarketDark } from "@components/Landing-Page/Svgs/Svg";

interface DailyAIMarketProps { isDark?: boolean; }

export default function DailyAIMarketPage({ isDark = false }: DailyAIMarketProps) {
    return (
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-22 lg:gap-28 w-full">
            {/* Left - Description */}
            <div className="w-full md:w-1/2">
                {/* Icon */}
                <div className="mb-4">
                    {isDark ? (
                        <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="0.5" y="0.5" width="49" height="49" rx="11.5" fill="#07B47D" />
                            <rect x="0.5" y="0.5" width="49" height="49" rx="11.5" stroke="#333333" />
                            <path d="M27 19.75H23C22.04 19.75 20.25 19.75 20.25 17C20.25 14.25 22.04 14.25 23 14.25H27C27.96 14.25 29.75 14.25 29.75 17C29.75 17.96 29.75 19.75 27 19.75ZM23 15.75C22.01 15.75 21.75 15.75 21.75 17C21.75 18.25 22.01 18.25 23 18.25H27C28.25 18.25 28.25 17.99 28.25 17C28.25 15.75 27.99 15.75 27 15.75H23Z" fill="#0F0F0F" />
                            <path d="M28 35.7499H22C16.38 35.7499 15.25 33.1699 15.25 28.9999V22.9999C15.25 18.4399 16.9 16.4899 20.96 16.2799C21.37 16.2599 21.73 16.5699 21.75 16.9899C21.77 17.4099 21.45 17.7499 21.04 17.7699C18.2 17.9299 16.75 18.7799 16.75 22.9999V28.9999C16.75 32.6999 17.48 34.2499 22 34.2499H28C32.52 34.2499 33.25 32.6999 33.25 28.9999V22.9999C33.25 18.7799 31.8 17.9299 28.96 17.7699C28.55 17.7499 28.23 17.3899 28.25 16.9799C28.27 16.5699 28.63 16.2499 29.04 16.2699C33.1 16.4899 34.75 18.4399 34.75 22.9899V28.9899C34.75 33.1699 33.62 35.7499 28 35.7499Z" fill="#0F0F0F" />
                        </svg>

                    ) : (
                        <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="0.5" y="0.5" width="49" height="49" rx="11.5" fill="#069B6C" />
                            <rect x="0.5" y="0.5" width="49" height="49" rx="11.5" stroke="#D9D9D9" />
                            <path d="M27 19.75H23C22.04 19.75 20.25 19.75 20.25 17C20.25 14.25 22.04 14.25 23 14.25H27C27.96 14.25 29.75 14.25 29.75 17C29.75 17.96 29.75 19.75 27 19.75ZM23 15.75C22.01 15.75 21.75 15.75 21.75 17C21.75 18.25 22.01 18.25 23 18.25H27C28.25 18.25 28.25 17.99 28.25 17C28.25 15.75 27.99 15.75 27 15.75H23Z" fill="white" />
                            <path d="M28 35.7499H22C16.38 35.7499 15.25 33.1699 15.25 28.9999V22.9999C15.25 18.4399 16.9 16.4899 20.96 16.2799C21.37 16.2599 21.73 16.5699 21.75 16.9899C21.77 17.4099 21.45 17.7499 21.04 17.7699C18.2 17.9299 16.75 18.7799 16.75 22.9999V28.9999C16.75 32.6999 17.48 34.2499 22 34.2499H28C32.52 34.2499 33.25 32.6999 33.25 28.9999V22.9999C33.25 18.7799 31.8 17.9299 28.96 17.7699C28.55 17.7499 28.23 17.3899 28.25 16.9799C28.27 16.5699 28.63 16.2499 29.04 16.2699C33.1 16.4899 34.75 18.4399 34.75 22.9899V28.9899C34.75 33.1699 33.62 35.7499 28 35.7499Z" fill="white" />
                        </svg>


                    )}
                </div>

                <h3 className={`text-2xl md:text-3xl font-bold mb-3 ${isDark ? "text-white" : "text-[#0F0F0F]"}`}>
                    Daily AI Market Roundup
                </h3>
                <p className={`text-sm md:text-sm mb-5 leading-relaxed ${isDark ? "text-[#A0A0A0]" : "text-[#6A6A6A]"}`}>
                    Start your day with an AI-powered market summary covering top stock moves, important news, and key insights from the Pakistan Stock Exchange.                     </p>
                <ul className="space-y-2 list-disc list-inside">
                    {[
                        "Get top gainers, losers, and market highlights",
                        "Stay updated with AI-curated daily insight",
                        "Understand major events affecting PSX",
                    ].map((item) => (
                        <li key={item} className={`text-sm ${isDark ? "text-white" : "text-[#161616]"}`}>
                            {item}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Right - Chart SVG */}
            <div className="w-full md:w-[40%] overflow-hidden [&_svg]:w-full [&_svg]:h-auto">
                {isDark ? <DailyAIMarketDark /> : <DailyAIMarket />}
            </div>
        </div>
    );
}
