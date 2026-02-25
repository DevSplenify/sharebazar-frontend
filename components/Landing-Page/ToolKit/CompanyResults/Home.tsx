"use client";

import { CompanyResult, CompanyResultDark } from "@components/Landing-Page/Svgs/Svg";

interface CompanyResultProps { isDark?: boolean; }

export default function CompanyResultPage({ isDark = false }: CompanyResultProps) {
    return (
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-22 lg:gap-28 w-full">
            {/* Left - Description */}
            <div className="w-full md:w-1/2">
                {/* Icon */}
                <div className="mb-4">
                    {isDark ? (
                        <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="0.5" y="0.5" width="49" height="49" rx="11.5" fill="#84A3F0" />
                            <rect x="0.5" y="0.5" width="49" height="49" rx="11.5" stroke="#333333" />
                            <path d="M29 35.75H21C17.35 35.75 15.25 33.65 15.25 30V20C15.25 16.35 17.35 14.25 21 14.25H29C32.65 14.25 34.75 16.35 34.75 20V30C34.75 33.65 32.65 35.75 29 35.75ZM21 15.75C18.14 15.75 16.75 17.14 16.75 20V30C16.75 32.86 18.14 34.25 21 34.25H29C31.86 34.25 33.25 32.86 33.25 30V20C33.25 17.14 31.86 15.75 29 15.75H21Z" fill="#0F0F0F" />
                            <path d="M31.5 22.25H29.5C27.98 22.25 26.75 21.02 26.75 19.5V17.5C26.75 17.09 27.09 16.75 27.5 16.75C27.91 16.75 28.25 17.09 28.25 17.5V19.5C28.25 20.19 28.81 20.75 29.5 20.75H31.5C31.91 20.75 32.25 21.09 32.25 21.5C32.25 21.91 31.91 22.25 31.5 22.25Z" fill="#0F0F0F" />
                            <path d="M25 26.75H21C20.59 26.75 20.25 26.41 20.25 26C20.25 25.59 20.59 25.25 21 25.25H25C25.41 25.25 25.75 25.59 25.75 26C25.75 26.41 25.41 26.75 25 26.75Z" fill="#0F0F0F" />
                            <path d="M29 30.75H21C20.59 30.75 20.25 30.41 20.25 30C20.25 29.59 20.59 29.25 21 29.25H29C29.41 29.25 29.75 29.59 29.75 30C29.75 30.41 29.41 30.75 29 30.75Z" fill="#0F0F0F" />
                        </svg>


                    ) : (
                        <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="0.5" y="0.5" width="49" height="49" rx="11.5" fill="#84A3F0" />
                            <rect x="0.5" y="0.5" width="49" height="49" rx="11.5" stroke="#D9D9D9" />
                            <path d="M29 35.75H21C17.35 35.75 15.25 33.65 15.25 30V20C15.25 16.35 17.35 14.25 21 14.25H29C32.65 14.25 34.75 16.35 34.75 20V30C34.75 33.65 32.65 35.75 29 35.75ZM21 15.75C18.14 15.75 16.75 17.14 16.75 20V30C16.75 32.86 18.14 34.25 21 34.25H29C31.86 34.25 33.25 32.86 33.25 30V20C33.25 17.14 31.86 15.75 29 15.75H21Z" fill="white" />
                            <path d="M31.5 22.25H29.5C27.98 22.25 26.75 21.02 26.75 19.5V17.5C26.75 17.09 27.09 16.75 27.5 16.75C27.91 16.75 28.25 17.09 28.25 17.5V19.5C28.25 20.19 28.81 20.75 29.5 20.75H31.5C31.91 20.75 32.25 21.09 32.25 21.5C32.25 21.91 31.91 22.25 31.5 22.25Z" fill="white" />
                            <path d="M25 26.75H21C20.59 26.75 20.25 26.41 20.25 26C20.25 25.59 20.59 25.25 21 25.25H25C25.41 25.25 25.75 25.59 25.75 26C25.75 26.41 25.41 26.75 25 26.75Z" fill="white" />
                            <path d="M29 30.75H21C20.59 30.75 20.25 30.41 20.25 30C20.25 29.59 20.59 29.25 21 29.25H29C29.41 29.25 29.75 29.59 29.75 30C29.75 30.41 29.41 30.75 29 30.75Z" fill="white" />
                        </svg>

                    )}
                </div>

                <h3 className={`text-2xl md:text-3xl font-bold mb-3 ${isDark ? "text-white" : "text-[#0F0F0F]"}`}>
                    Company Results
                </h3>
                <p className={`text-sm md:text-sm mb-5 leading-relaxed ${isDark ? "text-[#A0A0A0]" : "text-[#6A6A6A]"}`}>
                    Stay updated with detailed company earnings, financial reports, and performance summaries that help you understand which businesses are growing and why                </p>
                <ul className="space-y-2 list-disc list-inside">
                    {[
                        "View quarterly and annual financial results",
                        "Access key metrics like EPS, revenue, and profit",
                        "Stay informed with official PSX announcements",
                    ].map((item) => (
                        <li key={item} className={`text-sm ${isDark ? "text-white" : "text-[#161616]"}`}>
                            {item}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Right - Chart SVG */}
            <div className="w-full md:w-[40%] overflow-hidden [&_svg]:w-full [&_svg]:h-auto">
                {isDark ? <CompanyResult /> : <CompanyResultDark />}
            </div>
        </div>
    );
}
