"use client";

import { GoogleStore, AppleStore, FaceBook, Instagram, LinkedIn, Youtube, Twitter, FooterLogoLight, FooterLogoDark } from "../Svgs/Svg";

interface FooterProps { isDark?: boolean; }

const footerLinks = [
    {
        heading: "HOME",
        links: ["Bazaar AI", "Bazaar Podcast", "Competitions", "Bazaar Charts", "Bazaar Research"],
    },
    {
        heading: "TRADING",
        links: ["Platform", "Tracking", "Bots", "Copy Trading"],
    },
    {
        heading: "BAZAAR",
        links: ["Dashboard", "Gainers and Decliners", "Watchlist", "Bazaar Baat Cheet", "Bazaar Map", "Bazaar Screener", "Historical Data"],
    },
    {
        heading: "ANNOUNCEMENTS",
        links: ["All Announcements", "Financial results", "News & Updates", "Board Meetings", "Shareholder Meetings", "Payouts"],
    },
    {
        heading: "CONTACT US",
        links: ["Help & Support", "Terms & Conditions", "Privacy Policy"],
    },
];

export default function Footer({ isDark = false }: FooterProps) {
    return (
        <footer className="w-full">
            <div className={`3xl:max-w-8xl mx-auto 3xl:rounded-2xl ${isDark ? "bg-[#0F0F0F]" : "bg-white"}`}>
            <div className="max-w-8xl mx-auto px-4 md:px-8 lg:px-12 pt-10 md:pt-14 pb-6">

                {/* Top — Nav columns: 2-col on mobile, 5-col on desktop */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-x-6 gap-y-8 mb-10">
                    {footerLinks.map(({ heading, links }) => (
                        <div key={heading}>
                            <p className={`text-[16px] font-bold uppercase leading-none tracking-normal mb-4 ${isDark ? "text-white" : "text-[#0F0F0F]"}`}>
                                {heading}
                            </p>
                            <ul className="flex flex-col gap-0">
                                {links.map((link) => (
                                    <li key={link}>
                                        <a
                                            href="#"
                                            className={`text-[15px] font-normal leading-[30px] tracking-normal hover:underline ${isDark ? "text-[#A0A0A0] hover:text-white" : "text-[#717171] hover:text-[#0F0F0F]"}`}
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Divider */}
                <div className={`w-full h-px mb-8 ${isDark ? "bg-[#2A2A2A]" : "bg-[#E5E7EB]"}`} />

                {/* Middle — Disclaimer + Store buttons */}
                <div className="flex flex-col lg:flex-row lg:justify-between lg:gap-10 mb-10">

                    {/* Disclaimer */}
                    <div className="max-w-2xl mb-8 lg:mb-0">
                        <p className={`text-[16px] font-bold uppercase leading-none tracking-normal mb-3 ${isDark ? "text-white" : "text-[#0F0F0F]"}`}>
                            DISCLAIMER
                        </p>
                        <p className={`text-[15px] font-normal leading-[30px] tracking-normal ${isDark ? "text-[#A0A0A0]" : "text-[#717171]"}`}>
                            Sharebazaar, a PSX authorized data redistributor, and CS Solutions (Pvt.) Ltd. make no guarantees regarding the
                            timeliness, accuracy, or completeness of data on their website. They disclaim all warranties and assume no liability for any
                            damages, whether direct or indirect, arising from the use of their data. The information provided is not an offering of
                            financial instruments or investment advice. Users should not rely solely on the website&apos;s data for investment decisions.
                        </p>
                    </div>

                    {/* Store Buttons */}
                    <div className="flex flex-col items-center lg:items-start gap-3 shrink-0">
                        <a href="#" aria-label="Get it on Google Play">
                            <GoogleStore />
                        </a>
                        <a href="#" aria-label="Download on the App Store">
                            <AppleStore />
                        </a>
                    </div>

                </div>

                {/* Divider */}
                <div className={`w-full h-px mb-6 ${isDark ? "bg-[#2A2A2A]" : "bg-[#E5E7EB]"}`} />

                {/* Bottom — Logo + copyright + social */}
                <div className="flex flex-col items-center gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">

                    <div className="flex flex-col items-center gap-0 sm:flex-row sm:items-center sm:gap-3">
                        {isDark ? <FooterLogoDark /> : <FooterLogoLight />}
                        <span className={`text-[15px] font-normal leading-[30px] tracking-normal ${isDark ? "text-[#A0A0A0]" : "text-[#717171]"}`}>
                            © 2026 SHAREBAZAAR.COM
                        </span>
                    </div>

                    <div className="flex items-center gap-3">
                        <a href="#" aria-label="Facebook"><FaceBook /></a>
                        <a href="#" aria-label="Instagram"><Instagram /></a>
                        <a href="#" aria-label="LinkedIn"><LinkedIn /></a>
                        <a href="#" aria-label="YouTube"><Youtube /></a>
                        <a href="#" aria-label="Twitter / X"><Twitter /></a>
                    </div>

                </div>

            </div>
            </div>
        </footer>
    );
}
