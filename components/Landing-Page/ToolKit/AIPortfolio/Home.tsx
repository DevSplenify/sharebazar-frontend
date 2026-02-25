"use client";

import { PortfolioOverview, PortfolioOverviewDark } from "@components/Landing-Page/Svgs/Svg";

interface PortfolioOverviewProps { isDark?: boolean; }

export default function PortfolioOverviewPage({ isDark = false }: PortfolioOverviewProps) {
    return (
        <div className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-22 lg:gap-28 w-full">
            {/* Left - Chart SVG */}
            <div className="w-full md:w-[40%] overflow-hidden [&_svg]:w-full [&_svg]:h-auto">
                {isDark ? <PortfolioOverviewDark /> : <PortfolioOverview />}
            </div>

            {/* Right - Description */}
            <div className="w-full md:w-1/2">
                {/* Icon */}
                <div className="mb-4">
                    {isDark ? (
                        <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="0.5" y="0.5" width="49" height="49" rx="11.5" fill="#DCA05C" />
                            <rect x="0.5" y="0.5" width="49" height="49" rx="11.5" stroke="#333333" />
                            <path d="M31.32 25.7504H28C25.51 25.7504 24.25 24.3404 24.25 21.5504V18.6804C24.25 17.6604 24.37 16.2004 25.43 15.4004C26.32 14.7404 27.6 14.6904 29.49 15.2404C31.97 15.9604 34.04 18.0304 34.76 20.5104C35.31 22.3904 35.26 23.6804 34.6 24.5604C33.8 25.6304 32.34 25.7504 31.32 25.7504ZM27.28 16.3604C26.87 16.3604 26.55 16.4404 26.34 16.6004C25.95 16.8904 25.76 17.5704 25.76 18.6804V21.5604C25.76 23.8004 26.62 24.2604 28.01 24.2604H31.33C32.43 24.2604 33.11 24.0704 33.41 23.6804C33.76 23.2204 33.73 22.3004 33.34 20.9504C32.76 18.9804 31.06 17.2704 29.09 16.7004C28.35 16.4704 27.75 16.3604 27.28 16.3604Z" fill="#0F0F0F" />
                            <path d="M24.0704 35.7503C23.5404 35.7503 23.0004 35.7103 22.4604 35.6203C18.3704 34.9603 15.0404 31.6403 14.3804 27.5503C13.5304 22.2903 16.9204 17.3303 22.1104 16.2703C22.5204 16.1903 22.9104 16.4503 23.0004 16.8503C23.0804 17.2603 22.8204 17.6503 22.4204 17.7403C18.0304 18.6403 15.1504 22.8403 15.8804 27.3103C16.4404 30.7703 19.2504 33.5803 22.7104 34.1403C27.2004 34.8603 31.3904 31.9703 32.2804 27.5603C32.3604 27.1503 32.7604 26.8903 33.1604 26.9703C33.5704 27.0503 33.8304 27.4503 33.7504 27.8503C32.8004 32.5203 28.7204 35.7503 24.0704 35.7503Z" fill="#0F0F0F" />
                        </svg>

                    ) : (
                        <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="0.5" y="0.5" width="49" height="49" rx="11.5" fill="#D89447" />
                            <rect x="0.5" y="0.5" width="49" height="49" rx="11.5" stroke="#D9D9D9" />
                            <path d="M31.32 25.75H28C25.51 25.75 24.25 24.34 24.25 21.55V18.68C24.25 17.66 24.37 16.2 25.43 15.4C26.32 14.74 27.6 14.69 29.49 15.24C31.97 15.96 34.04 18.03 34.76 20.51C35.31 22.39 35.26 23.68 34.6 24.56C33.8 25.63 32.34 25.75 31.32 25.75ZM27.28 16.36C26.87 16.36 26.55 16.44 26.34 16.6C25.95 16.89 25.76 17.57 25.76 18.68V21.56C25.76 23.8 26.62 24.26 28.01 24.26H31.33C32.43 24.26 33.11 24.07 33.41 23.68C33.76 23.22 33.73 22.3 33.34 20.95C32.76 18.98 31.06 17.27 29.09 16.7C28.35 16.47 27.75 16.36 27.28 16.36Z" fill="white" />
                            <path d="M24.0704 35.7498C23.5404 35.7498 23.0004 35.7098 22.4604 35.6198C18.3704 34.9598 15.0404 31.6398 14.3804 27.5498C13.5304 22.2898 16.9204 17.3298 22.1104 16.2698C22.5204 16.1898 22.9104 16.4498 23.0004 16.8498C23.0804 17.2598 22.8204 17.6498 22.4204 17.7398C18.0304 18.6398 15.1504 22.8398 15.8804 27.3098C16.4404 30.7698 19.2504 33.5798 22.7104 34.1398C27.2004 34.8598 31.3904 31.9698 32.2804 27.5598C32.3604 27.1498 32.7604 26.8898 33.1604 26.9698C33.5704 27.0498 33.8304 27.4498 33.7504 27.8498C32.8004 32.5198 28.7204 35.7498 24.0704 35.7498Z" fill="white" />
                        </svg>

                    )}
                </div>

                <h3 className={`text-2xl md:text-3xl font-bold mb-3 ${isDark ? "text-white" : "text-[#0F0F0F]"}`}>
                    AI Portfolio Insights
                </h3>
                <p className={`text-sm md:text-sm mb-5 leading-relaxed ${isDark ? "text-[#A0A0A0]" : "text-[#6A6A6A]"}`}>
                    Let Bazaar AI break down your portfolio with smart analysis, performance tracking, and personalized insights so you can invest with more confidence.                </p>
                <ul className="space-y-2 list-disc list-inside">
                    {[
                        "Analyze portfolio risk and performance trends",
                        "Receive AI-driven suggestions and signals",
                        "Discover opportunities to improve returns",
                    ].map((item) => (
                        <li key={item} className={`text-sm ${isDark ? "text-white" : "text-[#161616]"}`}>
                            {item}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
