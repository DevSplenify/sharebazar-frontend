"use client";

import { useState } from "react";
import Link from "next/link";
import { MainLogoIcon } from "@components/Landing-Page/Svgs/Svg";

const NAV_LINKS = ["Home", "Bazaar AI", "Trading", "Mobile App", "Contact Us"];

const SunIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
        <path d="M12 2V4M12 20V22M2 12H4M20 12H22M4.93 4.93L6.34 6.34M17.66 17.66L19.07 19.07M4.93 19.07L6.34 17.66M17.66 6.34L19.07 4.93" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
);

const MoonIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const MenuIcon = ({ className = "" }: { className?: string }) => (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <path d="M2.5 7.5C2.5 6.81 3.06 6.25 3.75 6.25H26.25C26.94 6.25 27.5 6.81 27.5 7.5C27.5 8.19 26.94 8.75 26.25 8.75H3.75C3.06 8.75 2.5 8.19 2.5 7.5ZM26.25 13.75H3.75C3.06 13.75 2.5 14.31 2.5 15C2.5 15.69 3.06 16.25 3.75 16.25H26.25C26.94 16.25 27.5 15.69 27.5 15C27.5 14.31 26.94 13.75 26.25 13.75ZM26.25 21.25H3.75C3.06 21.25 2.5 21.81 2.5 22.5C2.5 23.19 3.06 23.75 3.75 23.75H26.25C26.94 23.75 27.5 23.19 27.5 22.5C27.5 21.81 26.94 21.25 26.25 21.25Z" fill="currentColor" />
    </svg>
);

const CloseIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
);

interface NavBarProps {
    isDark: boolean;
    setIsDark: (val: boolean) => void;
    activeLink: string;
    setActiveLink: (val: string) => void;
    lang: "en" | "ur";
    setLang: (val: "en" | "ur") => void;
}

export default function NavBar({ isDark, setIsDark, activeLink, setActiveLink, lang, setLang }: NavBarProps) {
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLinkClick = (link: string) => {
        setActiveLink(link);
        setMenuOpen(false);
    };

    return (
        <>
            <nav className="relative bg-transparent z-50 h-[68px] transition-colors duration-300">
            <div className="w-full h-full flex items-center justify-between px-4 md:px-6 lg:px-10 xl:px-16">

                {/* Left: Hamburger (mobile only) + Logo */}
                <div className="flex items-center gap-2 min-w-0">
                    {/* Hamburger — visible on mobile/tablet, hidden on desktop */}
                    <button
                        onClick={() => setMenuOpen(true)}
                        className={`cursor-pointer lg:hidden shrink-0 transition-colors ${isDark ? "text-white" : "text-[#161616]"}`}
                        aria-label="Open menu"
                    >
                        <MenuIcon />
                    </button>

                    {/* Logo */}
                    <div className={`transition-all duration-300 ${isDark ? "text-white" : "text-[#161616]"}`}>
                        <MainLogoIcon className="w-[150px] h-auto sm:w-[170px] lg:w-[205px]" />
                    </div>
                </div>

                {/* Nav Links — desktop only */}
                <div className="hidden lg:flex items-center gap-7 xl:gap-9">
                    {NAV_LINKS.map(link => (
                        <button
                            key={link}
                            onClick={() => setActiveLink(link)}
                            className={`cursor-pointer text-sm font-medium transition-colors ${
                                activeLink === link
                                    ? "text-primary"
                                    : isDark
                                        ? "text-white"
                                        : "text-[#161616]"
                            }`}
                        >
                            {link}
                        </button>
                    ))}
                </div>

                {/* Right Controls */}
                <div className="flex items-center gap-2 md:gap-3">

                    {/* Language Toggle — hidden on mobile/tablet, shown on md+ */}
                    <div className={`hidden md:flex items-center gap-2 p-1.5 rounded-xl text-sm font-medium ${
                        isDark ? "bg-[#141414] border border-[#262626]" : "bg-[#F8F8F8] border border-[#E6E6E6]"
                    }`}>
                        <button
                            onClick={() => setLang("en")}
                            className={`cursor-pointer px-2 py-1.5 rounded-md transition-colors ${
                                lang === "en"
                                    ? isDark ? "bg-[#07B491] text-[#0F0F0F]" : "bg-[#07B491] text-white"
                                    : isDark ? "text-white" : "text-[#161616]"
                            }`}
                        >
                            English
                        </button>
                        <button
                            onClick={() => setLang("ur")}
                            className={`cursor-pointer px-2 py-1.5 rounded-md transition-colors ${
                                lang === "ur"
                                    ? isDark ? "bg-[#07B491] text-[#0F0F0F]" : "bg-[#07B491] text-white"
                                    : isDark ? "text-white" : "text-[#161616]"
                            }`}
                        >
                            Urdu
                        </button>
                    </div>

                    {/* Dark / Light Toggle — hidden on mobile/tablet, shown on md+ */}
                    <div className={`hidden md:flex items-center gap-2 p-1.5 rounded-xl ${
                        isDark ? "bg-[#141414] border border-[#262626]" : "bg-[#F8F8F8] border border-[#E6E6E6]"
                    }`}>
                        <button
                            onClick={() => setIsDark(false)}
                            className={`cursor-pointer p-1.5 rounded-md transition-colors ${
                                !isDark ? "bg-[#07B491] text-white" : "text-white"
                            }`}
                            aria-label="Light mode"
                        >
                            <SunIcon />
                        </button>
                        <button
                            onClick={() => setIsDark(true)}
                            className={`cursor-pointer p-1.5 rounded-md transition-colors ${
                                isDark ? "bg-[#07B491] text-[#0F0F0F]" : "text-[#161616]"
                            }`}
                            aria-label="Dark mode"
                        >
                            <MoonIcon />
                        </button>
                    </div>

                    {/* Sign Up — always visible */}
                    <Link href="/sign-in/sign-up" className={`cursor-pointer whitespace-nowrap px-3 py-2 sm:px-4 rounded-lg text-sm font-base transition-colors ${
                        isDark ? "bg-white text-[#0F0F0F]" : "bg-black text-white"
                    }`}>
                        Sign Up
                    </Link>

                    {/* Login — hidden on mobile/sm (available in mobile menu) */}
                    <Link href="/sign-in" className={`cursor-pointer hidden md:inline-flex whitespace-nowrap px-4 py-2 rounded-lg text-sm font-base transition-colors ${
                        isDark ? "bg-[#07B491] text-[#0F0F0F]" : "bg-[#07B491] text-white"
                    }`}>
                        Login
                    </Link>
                </div>
            </div>
            </nav>

            {/* Mobile Menu Overlay */}
            {menuOpen && (
                <div
                    className="fixed inset-0 z-60 bg-black/30 backdrop-blur-sm lg:hidden"
                    onClick={() => setMenuOpen(false)}
                >
                    {/* Menu Card */}
                    <div
                        className={`absolute top-4 w-auto ml-4 rounded-2xl shadow-xl p-5 flex flex-col gap-2 ${
                            isDark ? "bg-[#141414]" : "bg-white"
                        }`}
                        onClick={e => e.stopPropagation()}
                    >
                        {/* Close Button */}
                        <button
                            onClick={() => setMenuOpen(false)}
                            className={`cursor-pointer self-start transition-colors mb-1 ${
                                isDark ? "text-white" : "text-[#161616]"
                            }`}
                            aria-label="Close menu"
                        >
                            <CloseIcon />
                        </button>

                        {/* Nav Links */}
                        <div className="flex flex-col gap-1">
                            {NAV_LINKS.map(link => (
                                <button
                                    key={link}
                                    onClick={() => handleLinkClick(link)}
                                    className={`cursor-pointer w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                                        activeLink === link
                                            ? isDark ? "bg-white text-[#0F0F0F]" : "bg-black text-white"
                                            : isDark ? "text-white" : "text-[#161616]"
                                    }`}
                                >
                                    {link}
                                </button>
                            ))}
                        </div>

                        {/* Divider */}
                        <div className={`border-t my-2 ${isDark ? "border-[#262626]" : "border-gray-100"}`} />

                        {/* Bottom Controls */}
                        <div className="flex items-center gap-3">
                            {/* Language Toggle */}
                            <div className={`flex items-center gap-2 p-1.5 rounded-xl text-sm font-medium ${
                                isDark ? "bg-[#141414] border border-[#262626]" : "bg-[#F8F8F8] border border-[#E6E6E6]"
                            }`}>
                                <button
                                    onClick={() => setLang("en")}
                                    className={`cursor-pointer px-2 py-1.5 rounded-md transition-colors ${
                                        lang === "en"
                                            ? isDark ? "bg-[#07B491] text-[#0F0F0F]" : "bg-[#07B491] text-white"
                                            : isDark ? "text-white" : "text-[#161616]"
                                    }`}
                                >
                                    English
                                </button>
                                <button
                                    onClick={() => setLang("ur")}
                                    className={`cursor-pointer px-2 py-1.5 rounded-md transition-colors ${
                                        lang === "ur"
                                            ? isDark ? "bg-[#07B491] text-[#0F0F0F]" : "bg-[#07B491] text-white"
                                            : isDark ? "text-white" : "text-[#161616]"
                                    }`}
                                >
                                    Urdu
                                </button>
                            </div>

                            {/* Dark / Light Toggle */}
                            <div className={`flex items-center gap-2 p-1.5 rounded-xl ${
                                isDark ? "bg-[#141414] border border-[#262626]" : "bg-[#F8F8F8] border border-[#E6E6E6]"
                            }`}>
                                <button
                                    onClick={() => setIsDark(false)}
                                    className={`cursor-pointer p-1.5 rounded-md transition-colors ${
                                        !isDark ? "bg-[#07B491] text-white" : "text-white"
                                    }`}
                                    aria-label="Light mode"
                                >
                                    <SunIcon />
                                </button>
                                <button
                                    onClick={() => setIsDark(true)}
                                    className={`cursor-pointer p-1.5 rounded-md transition-colors ${
                                        isDark ? "bg-[#07B491] text-[#0F0F0F]" : "text-[#161616]"
                                    }`}
                                    aria-label="Dark mode"
                                >
                                    <MoonIcon />
                                </button>
                            </div>
                        </div>

                        {/* Sign Up / Login */}
                        <div className="flex gap-2 mt-1">
                            <Link
                                href="/sign-in/sign-up"
                                onClick={() => setMenuOpen(false)}
                                className={`cursor-pointer flex-1 py-2.5 rounded-lg text-sm font-base text-center transition-colors ${
                                    isDark ? "bg-white text-[#0F0F0F]" : "bg-black text-white"
                                }`}
                            >
                                Sign Up
                            </Link>
                            <Link
                                href="/sign-in"
                                onClick={() => setMenuOpen(false)}
                                className={`cursor-pointer flex-1 py-2.5 rounded-lg text-sm font-base text-center transition-colors ${
                                    isDark ? "bg-[#07B491] text-[#0F0F0F]" : "bg-[#07B491] text-white"
                                }`}
                            >
                                Login
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
