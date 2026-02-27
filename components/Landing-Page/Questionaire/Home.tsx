"use client";

import { useState } from "react";

const faqs = [
    {
        question: "What is Share Bazaar and how does it help traders?",
        answer: "Share Bazaar is an all-in-one trading and learning platform that helps you understand the market with live PSX data, Bazaar AI insights, daily podcasts, and smart tools — so you can trade with more confidence and clarity.",
    },
    {
        question: "When should I expect to see results from my trading on Sharebazaar?",
        answer: "Results vary based on your strategy and market conditions. Most users start seeing improvements in decision-making within the first few weeks of using our AI insights and learning tools.",
    },
    {
        question: "How to deploy the trading bots in your account?",
        answer: "Navigate to the Bots section in your dashboard, select a strategy, configure your parameters, and activate the bot. Our step-by-step guide walks you through the entire setup process.",
    },
    {
        question: "Does Share bazaar works with real trade and real money?",
        answer: "Share Bazaar provides real-time market data and AI-powered insights to help you make informed decisions. Always trade responsibly and within your financial means.",
    },
    {
        question: "What are the Core Features of this platform?",
        answer: "Core features include live PSX market data, Bazaar AI chat assistant, technical analysis tools, market podcasts, shariah-compliant stock filters, portfolio tracking, and educational content.",
    },
];

interface QuestionaireProps { isDark?: boolean; }

export default function Questionaire({ isDark = false }: QuestionaireProps) {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

    const bg = isDark ? "bg-[#0F0F0F]" : "bg-[#F2F2F2]";
    const headingColor = isDark ? "text-white" : "text-[#0F0F0F]";
    const cardBg = isDark ? "bg-[#141414] border-[#2a2a2a]" : "bg-white border-[#E8E8E8]";
    const questionColor = isDark ? "text-white" : "text-[#0F0F0F]";
    const answerColor = isDark ? "text-[#A0A0A0]" : "text-[#555555]";


    return (
        <section className="relative z-10 w-full py-16 md:py-12">
            <div className={`3xl:max-w-8xl mx-auto px-4 md:px-8 lg:px-12 3xl:rounded-2xl py-10 md:py-12 ${bg}`}>

                {/* Heading */}
                <div className="text-center mb-10">
                    <h2 className={`text-[28px] md:text-[40px] lg:text-[48px] font-bold leading-tight ${headingColor}`}>
                        Questions?<br />We&apos;re here to assist!
                    </h2>
                </div>

                {/* FAQ list */}
                <div className="max-w-5xl mx-auto flex flex-col gap-4">
                    {faqs.map((faq, i) => (
                        <div key={i} className={`rounded-lg py-2 ${cardBg}`}>
                            <button
                                onClick={() => toggle(i)}
                                className="w-full flex items-center justify-between px-6 py-5 text-left cursor-pointer"
                            >
                                <span className={`text-sm md:text-base font-medium ${questionColor}`}>
                                    {faq.question}
                                </span>
                                <span className="ml-4 shrink-0">
                                    {openIndex === i ? (
                                        <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M19.0625 17.8125L15 13.4375L10.9375 17.8125" stroke={isDark ? "white" : "black"} strokeWidth="1.875" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                    ) : (
                                        <svg width="31" height="30" viewBox="0 0 31 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M11.2475 12.1173L15.233 16.5625L19.3713 12.2591" stroke={isDark ? "white" : "black"} strokeWidth="1.875" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                    )}
                                </span>
                            </button>
                            {openIndex === i && (
                                <div className="px-6 pb-6">
                                    <p className={`text-sm leading-relaxed ${answerColor}`}>{faq.answer}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
