"use client";

import { useState, useRef } from "react";

interface ActionProps { isDark?: boolean; }

export default function Action({ isDark = false }: ActionProps) {
    const [playing, setPlaying] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);

    const handlePlay = () => {
        const video = videoRef.current;
        if (!video) return;
        if (playing) {
            video.pause();
        } else {
            video.play().catch(() => { });
        }
    };

    return (
        <section className="relative z-10 px-4 md:px-8 lg:px-12 py-6">
            <div className={`${isDark ? "bg-[#0F0F0F]" : "bg-white"} rounded-xl p-6 md:p-10 max-w-8xl mx-auto flex flex-col items-center`}>

                {/* Badge */}
                <div className="mb-5">
                    <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium ${isDark ? "bg-[#103E0C] text-[#FFFFFF]" : "bg-[#D8F7D6] text-[#010103]"
                        }`}>
                        Overview of Interface
                    </span>
                </div>

                {/* Heading */}
                <h2 className={`text-[26px] md:text-4xl lg:text-[48px] font-bold leading-tight text-center mb-4 ${isDark ? "text-white" : "text-[#0F0F0F]"
                    }`}>
                    Watch Share Bazaar in Action
                </h2>

                {/* Subtext */}
                <p className={`text-sm md:text-base leading-relaxed text-center max-w-lg mb-10 ${isDark ? "text-[#A0A0A0]" : "text-[#717171]"
                    }`}>
                    Take a quick walkthrough of our platform and see how Bazaar<br className="hidden md:block" />
                    AI, live market data, and smart tools work together.
                </p>

                {/* Video Container */}
                <div className={`relative w-full h-[400px] md:h-[700px] rounded-2xl overflow-hidden  border ${isDark ? "border-[#2A2A2A]" : "border-[#E5E7EB]"
                    }`}>
                    <video
                        ref={videoRef}
                        src="/trading.mp4"
                        className="w-full h-full object-cover block"
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="auto"
                        onPlay={() => setPlaying(true)}
                        onPause={() => setPlaying(false)}
                        onEnded={() => setPlaying(false)}
                    />
                    {/* Play/Pause overlay */}
                    <button
                        onClick={handlePlay}
                        className={`absolute inset-0 flex items-center justify-center group transition-opacity duration-300 ${playing ? "opacity-0 hover:opacity-100" : "opacity-100"}`}
                        aria-label={playing ? "Pause video" : "Play video"}
                    >
                        <div className="relative z-10 w-16 h-16 md:w-20 md:h-20 rounded-full bg-[#07B491] flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                            {playing ? (
                                /* Pause icon */
                                <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <rect width="80" height="80" rx="40" fill="#069B7E" />
                                    <rect x="28" y="26" width="8" height="28" rx="2" fill="white" />
                                    <rect x="44" y="26" width="8" height="28" rx="2" fill="white" />
                                </svg>
                            ) : (
                                /* Play icon */
                                <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <rect width="80" height="80" rx="40" fill="#069B7E" />
                                    <path d="M40 20C28.96 20 20 28.96 20 40C20 51.04 28.96 60 40 60C51.04 60 60 51.04 60 40C60 28.96 51.04 20 40 20ZM45.32 43.46L42.76 44.94L40.2 46.42C36.9 48.32 34.2 46.76 34.2 42.96V40V37.04C34.2 33.22 36.9 31.68 40.2 33.58L42.76 35.06L45.32 36.54C48.62 38.44 48.62 41.56 45.32 43.46Z" fill="white" />
                                </svg>
                            )}
                        </div>
                    </button>
                </div>

            </div>
        </section>
    );
}
