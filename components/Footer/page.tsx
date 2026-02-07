"use client";

import Link from "next/link";
import { BgGradient } from "./BgGradient";
import { MainLogoIcon } from "@components/SideBar/MainLogo";

const footerLinks = {
    home: [
        { label: "Bazaar AI", href: "/ai-chat" },
        { label: "Bazaar Podcast", href: "/bazar-podcasts" },
        { label: "Competitions", href: "/competitions" },
        { label: "Bazaar Charts", href: "/bazar-charts" },
        { label: "Bazaar Research", href: "/bazar-research" },
    ],
    trading: [
        { label: "Platform", href: "/trading/platform" },
        { label: "Tracking", href: "/trading/trading-view" },
        { label: "Bots", href: "/trading/bots" },
        { label: "Copy Trading", href: "/trading/copy-trading" },
    ],
    bazaar: [
        { label: "Dashboard", href: "/dashboard" },
        { label: "Gainers and Decliners", href: "/dashboard/gainers-and-decliners" },
        { label: "Watchlist", href: "/dashboard/watch-list" },
        { label: "Sectors", href: "/dashboard/sectors" },
        { label: "Bazaar Map", href: "/dashboard/bazar-map" },
        { label: "Bazaar Screener", href: "/dashboard/bazar-screeners" },
        { label: "Historical Data", href: "/dashboard/historical-data" },
    ],
    announcements: [
        { label: "All Announcements", href: "/bazar-announcements" },
        { label: "Financial results", href: "/bazar-announcements/financial" },
        { label: "Board Meetings", href: "/bazar-announcements/board" },
        { label: "Shareholder Meetings", href: "/bazar-announcements/shareholder" },
        { label: "Payouts", href: "/bazar-announcements/payouts" },
    ],
    contact: [
        { label: "Help & Support", href: "/help-support" },
        { label: "News", href: "/bazar-news" },
        { label: "Bazaar Baat Cheet", href: "/bazar-baatcheet" },
    ],
};

function SocialIcon({
    href,
    children,
    ariaLabel,
}: {
    href: string;
    children: React.ReactNode;
    ariaLabel: string;
}) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={ariaLabel}
            className="w-10 h-10 rounded-full border border-[#3BB68A] flex items-center justify-center text-[#3BB68A] hover:bg-[#3BB68A] hover:text-white transition-colors"
        >
            {children}
        </a>
    );
}

function FooterColumn({
    heading,
    links,
}: {
    heading: string;
    links: { label: string; href: string }[];
}) {
    return (
        <div className="flex flex-col gap-3">
            <h3 className="text-[#333] font-bold text-sm uppercase tracking-wide">
                {heading}
            </h3>
            <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                    <li key={link.href}>
                        <Link
                            href={link.href}
                            className="text-[#888] text-sm font-normal hover:text-[#333] transition-colors"
                        >
                            {link.label}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default function Footer() {
    return (
        <footer className="w-full shrink-0 relative overflow-hidden">
            {/* CTA Section with gradient background */}
            <div className="relative overflow-hidden">
                <div className="absolute inset-0 w-full h-full pointer-events-none">
                    <BgGradient />
                </div>
                <div className="relative z-10 flex flex-col items-center py-12 px-6">
                    <MainLogoIcon
                        width={104}
                        height={104}
                    />
                    <h2 className="text-2xl md:text-3xl font-bold text-center mb-6">
                        <span className="text-[#3BB68A]">Share Bazaar</span>
                        <span className="text-[#222]">
                            {" "}
                            — Jahan Trading Bhi,
                        </span>
                        <br />
                        <span className="text-[#222]">Learning Bhi, Winning Bhi!</span>
                    </h2>
                    <div className="flex items-center gap-4">
                        <Link
                            href="/trading/platform"
                            className="bg-[#3BB68A] hover:bg-[#2ea377] text-white font-medium px-6 py-3 rounded-full flex items-center gap-2 transition-colors"
                        >
                            Start Trading
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M14.4291 18.8201C14.2391 18.8201 14.0491 18.7501 13.8991 18.6001C13.6091 18.3101 13.6091 17.8301 13.8991 17.5401L19.4391 12.0001L13.8991 6.46012C13.6091 6.17012 13.6091 5.69012 13.8991 5.40012C14.1891 5.11012 14.6691 5.11012 14.9591 5.40012L21.0291 11.4701C21.3191 11.7601 21.3191 12.2401 21.0291 12.5301L14.9591 18.6001C14.8091 18.7501 14.6191 18.8201 14.4291 18.8201Z" fill="white" />
                                <path d="M20.33 12.75H3.5C3.09 12.75 2.75 12.41 2.75 12C2.75 11.59 3.09 11.25 3.5 11.25H20.33C20.74 11.25 21.08 11.59 21.08 12C21.08 12.41 20.74 12.75 20.33 12.75Z" fill="white" />
                            </svg>

                        </Link>
                        <Link
                            href="/signup"
                            className="border border-[#BDC1C6] text-[#069B7E] font-medium px-6 py-3 rounded-full hover:bg-[#f5f5f5] transition-colors"
                        >
                            Sign Up
                        </Link>
                    </div>
                </div>
            </div>

            {/* Footer links section */}
            <div className="bg-white">
                <div className="max-w-full px-6 ">
                    <div className="border-t border-gray-200" />
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 md:gap-10 py-12">
                        <FooterColumn heading="HOME" links={footerLinks.home} />
                        <FooterColumn heading="TRADING" links={footerLinks.trading} />
                        <FooterColumn heading="BAZAAR" links={footerLinks.bazaar} />
                        <FooterColumn
                            heading="BAZAAR ANNOUNCEMENTS"
                            links={footerLinks.announcements}
                        />
                        <FooterColumn heading="CONTACT US" links={footerLinks.contact} />
                    </div>

                    {/* Bottom bar */}
                    <div className="border-t border-gray-200" />
                    <div className="flex flex-col md:flex-row items-center justify-between py-6 gap-4">
                        {/* Logo left */}
                        <Link
                            href="/"
                            className="flex items-center gap-2 shrink-0"
                            aria-label="Sharebazaar home"
                        >
                            <MainLogoIcon
                                width={46}
                                height={46}
                            />
                            <span className="text-black font-bold text-xl lowercase">
                                sharebazaar
                            </span>
                        </Link>

                        {/* Copyright center */}
                        <p className="text-[#666] text-sm text-center">
                            © 2026 Sharebazaar. All Rights Reserved.
                        </p>

                        {/* Social icons right */}
                        <div className="flex items-center gap-3 shrink-0">
                            <svg width="49" height="39" viewBox="0 0 49 39" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect opacity="0.25" x="0.5" y="0.5" width="47.6234" height="38" rx="19" stroke="black" />
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M21.8806 27V19.4994H19.9473V16.9146H21.8806V15.3626C21.8806 13.2539 22.9724 12 26.074 12H28.6563V14.5851H27.0422C25.8348 14.5851 25.7549 14.9464 25.7549 15.6205L25.7505 16.9143H28.6745L28.3324 19.4991H25.7505V27H21.8806Z" fill="#069B7E" />
                            </svg>

                            <svg width="49" height="39" viewBox="0 0 49 39" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect opacity="0.25" x="0.5" y="0.5" width="47.6234" height="38" rx="19" stroke="black" />
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M19.9473 26H16.207V17H19.9473V26Z" fill="#069B7E" />
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M18.066 15H18.0448C16.9286 15 16.207 14.333 16.207 13.4995C16.207 12.6483 16.9506 12 18.088 12C19.2253 12 19.9257 12.6483 19.9473 13.4995C19.9473 14.333 19.2253 15 18.066 15Z" fill="#069B7E" />
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M33.662 25.9998H29.9867V21.2954C29.9867 20.1137 29.4548 19.3074 28.1243 19.3074C27.1088 19.3074 26.504 19.851 26.2384 20.376C26.1412 20.5641 26.1173 20.8263 26.1173 21.0891V26H22.4414C22.4414 26 22.4899 18.0318 22.4414 17.2067H26.1173V18.4522C26.6052 17.8535 27.4789 17 29.4303 17C31.849 17 33.6622 18.2571 33.6622 20.958L33.662 25.9998Z" fill="#069B7E" />
                            </svg>


                            <svg width="49" height="39" viewBox="0 0 49 39" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect opacity="0.25" x="0.5" y="0.5" width="47.6234" height="38" rx="19" stroke="black" />
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M24.0768 16.9262L24.112 17.402L23.5264 17.3437C21.395 17.1204 19.533 16.363 17.952 15.091L17.179 14.4599L16.98 14.926C16.5584 15.9649 16.8277 17.0621 17.706 17.8001C18.1745 18.2079 18.0691 18.2661 17.261 18.0234C16.98 17.9457 16.734 17.8874 16.7106 17.9166C16.6286 17.9845 16.9097 18.8681 17.1322 19.2177C17.4367 19.7032 18.0574 20.179 18.7366 20.4605L19.3105 20.6839L18.6312 20.6936C17.9754 20.6936 17.952 20.7033 18.0222 20.9072C18.2565 21.5383 19.1816 22.2083 20.2122 22.4996L20.9383 22.7035L20.3059 23.0142C19.369 23.4609 18.2682 23.7133 17.1673 23.7328C16.6403 23.7425 16.207 23.7813 16.207 23.8104C16.207 23.9075 17.6358 24.4513 18.4673 24.6649C20.9617 25.296 23.9246 25.0242 26.1497 23.9464C27.7307 23.1793 29.3117 21.6549 30.0495 20.179C30.4476 19.3925 30.8458 17.9554 30.8458 17.266C30.8458 16.8194 30.8809 16.7611 31.5368 16.2271C31.9232 15.9164 32.2863 15.5765 32.3565 15.4794C32.4736 15.2949 32.4619 15.2949 31.8647 15.46C30.8692 15.7513 30.7287 15.7124 31.2206 15.2755C31.5836 14.9648 32.0169 14.4016 32.0169 14.2366C32.0169 14.2074 31.8412 14.256 31.6422 14.3434C31.4314 14.4405 30.9629 14.5861 30.6116 14.6735L29.9792 14.8386L29.4054 14.5181C29.0892 14.3434 28.6441 14.1492 28.4099 14.0909C27.8127 13.955 26.8992 13.9744 26.3605 14.1297C24.8966 14.5667 23.9714 15.693 24.0768 16.9262Z" fill="#069B7E" />
                            </svg>

                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}