"use client";

import BazaarAIChatModal from "@components/Bazar-Podcasts/BazaarAIChatModal";

interface HeroSectionProps {
    isDark: boolean;
}

export default function HeroSection({ isDark }: HeroSectionProps) {
    return (
        <section className="relative z-10 px-4 md:px-6 lg:px-10 xl:px-16 py-12 md:py-14 lg:py-20">
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8 max-w-7xl mx-auto">

                {/* Left — Text Content */}
                <div className="w-full lg:flex-1 flex flex-col items-center lg:items-start gap-6 text-center lg:text-left">
                    <h1
                        className={`text-[38px] lg:text-[52px] font-semibold leading-tight w-full ${isDark ? "text-white" : "text-[#0F0F0F]"}`}
                        style={{ letterSpacing: "-1.5px" }}
                    >
                        {/* Mobile: 4 lines */}
                        <span className="md:hidden">
                            Invest smarter in<br />
                            the Pakistan Stock<br />
                            Exchange with<br />
                            <span className="text-[#07B491]">Bazaar AI</span>
                        </span>
                        {/* md+: 2 lines */}
                        <span className="hidden md:inline lg:hidden">
                            Invest smarter in the Pakistan Stock<br />
                            Exchange with <span className="text-[#07B491]">Bazaar AI</span>
                        </span>
                        {/* lg+: natural wrap */}
                        <span className="hidden lg:inline">
                            Invest smarter in the<br />
                            Pakistan Stock Exchange<br />
                            with <span className="text-[#07B491]">Bazaar AI</span>
                        </span>
                    </h1>

                    <p className={`text-sm md:text-base leading-relaxed ${isDark ? "text-[#A0A0A0]" : "text-[#555555]"}`}>
                        Real-time market insights, AI-powered analysis, and smart learning — everything<br className="hidden md:block lg:hidden" />
                        {" "}you need to trade confidently in one place.
                    </p>

                    <div className="flex items-center justify-center lg:justify-start gap-3">
                        <button className="flex shrink-0 items-center gap-2 bg-[#07B491] text-white px-5 py-3 rounded-lg text-sm font-semibold cursor-pointer whitespace-nowrap">
                            Start Trading Now
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                        <button className={`shrink-0 px-5 py-3 rounded-lg text-sm font-semibold cursor-pointer border whitespace-nowrap ${isDark ? "border-[#333] text-white bg-transparent" : "border-[#E0E0E0] text-[#0F0F0F] bg-white"}`}>
                            Learn More
                        </button>
                    </div>
                </div>

                {/* Right — AI Chat Card with glow */}
                <div className="flex-1 flex items-center justify-center lg:justify-end w-full">
                    <div className="relative w-full lg:max-w-[440px] h-[420px] md:h-[460px] lg:h-[460px]">

                        {/* Glow behind the card — matches Figma */}
                        <div
                            className="absolute rounded-3xl -z-10"
                            style={{
                                inset: "-20px",
                                background: isDark
                                    ? "radial-gradient(ellipse 100% 100% at 50% 50%, rgba(6,155,126,0.4) 0%, rgba(6,155,126,0.15) 60%, transparent 85%)"
                                    : "radial-gradient(ellipse 100% 100% at 50% 50%, rgba(6,155,126,0.22) 0%, rgba(6,155,126,0.08) 60%, transparent 85%)",
                                filter: "blur(20px)",
                            }}
                        />

                        {/* Real BazaarAIChatModal — no header, auto-typing, inline */}
                        <BazaarAIChatModal
                            isOpen={true}
                            onClose={() => {}}
                            podcast={null}
                            inline={true}
                            hideHeader={true}
                            placeholder="Write prompt here"
                            autoTypingText="How can I invest in PSX?"
                            noFooterBackground={true}
                            sphereIconWidth={72}
                            sphereIconHeight={72}
                            greetingTitle="Bazaar AI"
                            sendLabel="Ask"
                            spinLogo={true}
                            cardBg={isDark ? "bg-[#141414]" : "bg-white"}
                            darkMode={isDark}
                        />
                    </div>
                </div>

            </div>
        </section>
    );
}
