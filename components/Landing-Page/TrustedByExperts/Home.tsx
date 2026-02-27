"use client";

import { useState } from "react";
import Image from "next/image";

const testimonials = [
    {
        badge: "CEO's Words",
        quote: (
            <>
                <span className="text-[#07B491]">Share Bazaar</span> has completely changed the way I look at the market.
                The AI insights are clear, the live updates are fast, and the learning
                content makes trading feel simple and confident. It&apos;s the perfect mix
                of trading, learning, and winning
            </>
        ),
        name: "Marium Arif",
        avatar: "/person.png",
    },
    {
        badge: "Investor",
        quote: (
            <>
                <span className="text-[#07B491]">Share Bazaar</span> gave me the confidence to start investing.
                The tools are intuitive, the data is real-time, and the AI portfolio
                insights have helped me make smarter decisions every single day.
            </>
        ),
        name: "Ahmed Khan",
        avatar: "/person.png",
    },
];

interface TrustedByExpertsProps { isDark?: boolean; }

export default function TrustedByExperts({ isDark = false }: TrustedByExpertsProps) {
    const [current, setCurrent] = useState(0);

    const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
    const next = () => setCurrent((c) => (c + 1) % testimonials.length);

    const t = testimonials[current];

    const cardBg = isDark ? "bg-[#141414] " : "bg-white border-[#F0F0F0]";
    const headingColor = isDark ? "text-white" : "text-[#0F0F0F]";
    const subColor = isDark ? "text-[#A0A0A0]" : "text-[#555555]";
    const badgeBg = isDark ? "bg-[#1f1f1f] text-[#FFFFFF]" : "bg-[#F2F2F2] text-[#010103]";
    const statHeading = isDark ? "text-white" : "text-[#161616] ";
    const statSub = isDark ? "text-[#A0A0A0]" : "text-[#161616]";

    return (
        <section className="relative z-10 px-4 md:px-8 lg:px-12 py-16 md:py-20">
            <div className="max-w-8xl mx-auto">

                {/* Heading */}
                <div className="text-center mb-12">
                    <h2 className={`text-[26px] md:text-4xl lg:text-[44px] font-bold leading-tight ${headingColor}`}>
                        Trusted by Expert Traders
                    </h2>
                    <p className={`mt-4 text-sm md:text-base leading-relaxed mx-auto max-w-md ${subColor}`}>
                        Join thousands of users who are trading smarter, learning<br className="hidden md:block" />
                        faster, and winning more.
                    </p>
                </div>

                {/* Content row */}
                <div className="flex flex-col lg:flex-row gap-5">

                    {/* Left — cards column */}
                    <div className="flex flex-col gap-5 flex-1 min-w-0">

                        {/* Testimonial card */}
                        <div className={`rounded-2xl border p-6 flex flex-col gap-6 ${cardBg}`}>
                            {/* Top row: badge + arrows */}
                            <div className="flex items-center justify-between">
                                <span className={`text-sm font-medium px-3 py-1 rounded-full ${badgeBg}`}>
                                    {t.badge}
                                </span>
                                <div className="flex items-center gap-2">
                                    <button onClick={prev} className="cursor-pointer">
                                        {isDark ? (
                                            <svg width="40" height="40" viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <rect width="46" height="46" rx="23" transform="matrix(-1 0 0 1 46 0)" fill="#1A1A1A"/>
                                                <path d="M27.0996 33.5092L18.4481 24.8576C17.4263 23.8359 17.4263 22.164 18.4481 21.1423L27.0996 12.4907" stroke="white" strokeWidth="1.99038" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                                            </svg>
                                        ) : (
                                            <svg width="40" height="40" viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <rect width="46" height="46" rx="23" transform="matrix(-1 0 0 1 46 0)" fill="#F2F2F2"/>
                                                <path d="M27.0996 33.5092L18.4481 24.8576C17.4263 23.8359 17.4263 22.164 18.4481 21.1423L27.0996 12.4907" stroke="black" strokeWidth="1.99038" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                                            </svg>
                                        )}
                                    </button>
                                    <button onClick={next} className="cursor-pointer">
                                        {isDark ? (
                                            <svg width="40" height="40" viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <rect width="46" height="46" rx="23" fill="#1A1A1A"/>
                                                <path d="M18.9004 33.5092L27.5519 24.8576C28.5737 23.8359 28.5737 22.164 27.5519 21.1423L18.9004 12.4907" stroke="white" strokeWidth="1.99038" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                                            </svg>
                                        ) : (
                                            <svg width="40" height="40" viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <rect width="46" height="46" rx="23" fill="#F2F2F2"/>
                                                <path d="M18.9004 33.5092L27.5519 24.8576C28.5737 23.8359 28.5737 22.164 27.5519 21.1423L18.9004 12.4907" stroke="black" strokeWidth="1.99038" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                                            </svg>
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* Quote */}
                            <p className={`text-sm md:text-base leading-relaxed ${isDark ? "text-[#D0D0D0]" : "text-[#161616]"}`}>
                                {t.quote}
                            </p>

                            {/* Avatar + name */}
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full overflow-hidden shrink-0">
                                    <Image src={t.avatar} alt={t.name} width={40} height={40} className="w-full h-full object-cover" />
                                </div>
                                <span className={`text-sm font-semibold ${headingColor}`}>{t.name}</span>
                            </div>
                        </div>

                        {/* Mobile-only image — between testimonial and stat cards */}
                        <div className="block lg:hidden w-full rounded-2xl overflow-hidden" style={{ height: "260px" }}>
                            <Image
                                src="/person.png"
                                alt="Expert Trader"
                                width={600}
                                height={260}
                                className="w-full h-full object-cover object-top"
                            />
                        </div>

                        {/* Stat cards — side-by-side on desktop, stacked on mobile */}
                        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-5">
                            {/* Stat 1 */}
                            <div className={`rounded-2xl border p-6 flex flex-col gap-4 ${cardBg}`}>
                                <div className="flex items-center justify-between gap-2">
                                    <span className={`text-3xl md:text-4xl font-bold ${statHeading}`}>50K+</span>
                                    <span className={`text-sm font-medium px-3 py-1 rounded-full whitespace-nowrap ${badgeBg}`}>
                                        Years of experiences
                                    </span>
                                </div>
                                <p className={`text-xs md:text-sm leading-relaxed ${statSub}`}>
                                    Join thousands of traders and learners who use Share Bazaar daily to stay updated, practice smarter, and improve their market decisions.
                                </p>
                            </div>

                            {/* Stat 2 */}
                            <div className={`rounded-2xl border p-6 flex flex-col gap-4 ${cardBg}`}>
                                <div className="flex items-center justify-between gap-2">
                                    <span className={`text-3xl md:text-4xl font-bold ${statHeading}`}>98%</span>
                                    <span className={`text-sm font-medium px-3 py-1 rounded-full whitespace-nowrap ${badgeBg}`}>
                                        Years of experiences
                                    </span>
                                </div>
                                <p className={`text-xs md:text-sm leading-relaxed ${statSub}`}>
                                    We focus on a smooth experience, reliable market data, and powerful tools — helping users feel confident at every step of their trading journey.
                                </p>
                            </div>
                        </div>

                    </div>

                    {/* Right — person image, same height as left column (desktop only) */}
                    <div className="hidden lg:block w-[300px] xl:w-[340px] shrink-0 rounded-2xl overflow-hidden">
                        <Image
                            src="/person.png"
                            alt="Expert Trader"
                            width={340}
                            height={600}
                            className="w-full h-full object-cover object-top"
                        />
                    </div>

                </div>
            </div>
        </section>
    );
}
