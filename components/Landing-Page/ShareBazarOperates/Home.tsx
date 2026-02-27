"use client";

import { GlobSvgLight, GlobeSvgDark, ShareBazarOperatesDark } from "../Svgs/Svg";

interface ShareBazarOperatesProps { isDark?: boolean; }

export default function ShareBazarOperates({ isDark = false }: ShareBazarOperatesProps) {
    return (
        <section className="relative z-10 w-full">
            {/* bg clips at 3xl, full-width below */}
            <div className={`3xl:max-w-8xl mx-auto 3xl:rounded-2xl overflow-hidden relative ${isDark ? "bg-[#0F0F0F]" : "bg-white"}`}>

                {/* Dark mode background SVG */}
                {isDark && (
                    <div className="absolute inset-0 z-0" style={{width:"100%",height:"100%"}}>
                        <div className="w-full h-full [&_svg]:w-full [&_svg]:h-full [&_svg]:max-w-none">
                            <ShareBazarOperatesDark />
                        </div>
                    </div>
                )}

                {/* content constrained + padded — matches Hero exactly */}
                <div className="relative z-10 max-w-8xl mx-auto px-4 md:px-8 lg:px-12 py-10 md:py-14">
                    <div className="flex flex-col md:flex-row items-start justify-between gap-10">

                        {/* Left — Text */}
                        <div className="flex-1 max-w-xl">
                            <h2 className={`text-[32px] md:text-[44px] lg:text-[52px] font-bold leading-tight mb-4 ${isDark ? "text-white" : "text-[#0F0F0F]"}`}>
                                Sharebazaar operates<br />in 130+ countries
                            </h2>

                            <p className={`text-sm md:text-base leading-relaxed mb-8 ${isDark ? "text-[#A0A0A0]" : "text-[#717171]"}`}>
                                Trusted by traders worldwide — bringing smarter investing, real-time insights, and powerful tools to everyone.
                            </p>

                            {/* CTA Button */}
                            <button className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#069B7E] text-white font-medium text-sm md:text-base hover:bg-[#057a63] transition-colors">
                                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M3.75 9H14.25M14.25 9L10.5 5.25M14.25 9L10.5 12.75" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                                Get Started Now
                            </button>

                            {/* Perks — scrollable on mobile, wrap on desktop */}
                            <div className="flex md:flex-wrap gap-6 mt-8 overflow-x-auto md:overflow-visible scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
                                {["No Paid Subscriptions", "No credit card required", "Try Now"].map((perk) => (
                                    <div key={perk} className="flex items-center gap-2 shrink-0">
                                        <span className="w-2 h-2 rounded-full bg-[#069B7E] shrink-0" />
                                        <span className={`text-sm ${isDark ? "text-[#A0A0A0]" : "text-[#555555]"}`}>{perk}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right — Globe SVG */}
                        <div className="shrink-0 w-[280px] md:w-[360px] lg:w-[420px] [&_svg]:w-full [&_svg]:h-auto self-center md:self-auto mx-auto md:mx-0">
                            {isDark ? <GlobeSvgDark /> : <GlobSvgLight />}
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
