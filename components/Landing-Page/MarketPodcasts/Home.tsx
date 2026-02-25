"use client";

import { useState, useRef, useEffect } from "react";

interface Podcast {
    id: string;
    title: string;
    author: string;
    date: string;
    duration: string;
    audioUrl: string;
}

const samplePodcasts: Podcast[] = [
    { id: "1", title: "Market Insights Weekly 12", author: "InvestSmart", date: "Nov 5, 2025 at 4:00 am", duration: "15 mins", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
    { id: "2", title: "Market Insights Weekly 12", author: "MarketWatch", date: "Nov 12, 2025 at 10:00 am", duration: "45 mins", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
    { id: "3", title: "Health & Wellness Report 8", author: "Healthline", date: "Nov 14, 2025 at 11:00 am", duration: "50 mins", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
    { id: "4", title: "EcoWatch Special Report 5", author: "EcoWatch", date: "Nov 16, 2025 at 1:00 pm", duration: "35 mins", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" },
    { id: "5", title: "Tech Stocks Review 8", author: "TechBulls", date: "Nov 18, 2025 at 2:00 pm", duration: "60 mins", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3" },
    { id: "6", title: "Global Economic Perspectives 6", author: "GlobalInvest", date: "Nov 20, 2025 at 3:00 pm", duration: "40 mins", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3" },
];

// Fixed bar heights — stable across renders
const BARS = Array.from({ length: 60 }, (_, i) =>
    Math.max(10, Math.abs(Math.sin(i * 0.4) * 80 + Math.cos(i * 0.7) * 15 + 20))
);

const formatTime = (s: number) => {
    if (!isFinite(s) || s === 0) return "00:00";
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
};

// ---- SVG icons ----
const SkipBackIcon = ({ isDark, onClick }: { isDark: boolean; onClick: () => void }) => (
    <button type="button" onClick={onClick} className="cursor-pointer bg-transparent border-none outline-none p-0 leading-none">
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <circle cx="18" cy="18" r="17.5" stroke={isDark ? "#3F3F3F" : "#DADCE0"} />
            <path d="M13 11v14M23.5 12l-8 6 8 6V12z" stroke={isDark ? "#D0D0D0" : "#0F0F0F"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    </button>
);

const SkipForwardIcon = ({ isDark, onClick }: { isDark: boolean; onClick: () => void }) => (
    <button type="button" onClick={onClick} className="cursor-pointer bg-transparent border-none outline-none p-0 leading-none">
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <circle cx="18" cy="18" r="17.5" stroke={isDark ? "#3F3F3F" : "#DADCE0"} />
            <path d="M23 11v14M12.5 12l8 6-8 6V12z" stroke={isDark ? "#D0D0D0" : "#0F0F0F"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    </button>
);

const PlayIcon = () => (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="20" fill="#07B491" />
        <path d="M26.5 20L16.5 26V14L26.5 20Z" fill="white" />
    </svg>
);

// ---- Main component ----
interface MarketPodcastsProps { isDark?: boolean; }

export default function MarketPodcasts({ isDark = false }: MarketPodcastsProps) {
    const [selectedIdx, setSelectedIdx] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const audioRef = useRef<HTMLAudioElement>(null);
    const shouldPlayRef = useRef(false);

    const selectedPodcast = samplePodcasts[selectedIdx];
    const progress = duration > 0 ? currentTime / duration : 0;

    const titleColor = isDark ? "text-white" : "text-[#0F0F0F]";
    const subColor = isDark ? "text-[#A0A0A0]" : "text-gray-500";
    const nowPlayingBg = isDark ? "bg-[#1C1C1C] border-[#2A2A2A]" : "bg-[#F8F8F8] border-[#E0EDE9]";
    const sideCardBg = isDark ? "bg-[#1C1C1C] border-[#2A2A2A]" : "bg-[#F8F8F8] border-[#E4EEEB]";
    const sideCardActiveBg = isDark ? "bg-[#1C1C1C] border-[#07B491]" : "bg-[#F8F8F8] border-[#069B7E]";

    // When track changes: reset, auto-play if was already playing
    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;
        setCurrentTime(0);
        setDuration(0);
        setIsPlaying(false);
        audio.load();
        if (shouldPlayRef.current) {
            audio.play().catch(() => {});
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedIdx]);

    const handlePlayPause = () => {
        const audio = audioRef.current;
        if (!audio) return;
        if (isPlaying) {
            audio.pause();
        } else {
            audio.play().catch(() => {});
        }
    };

    const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
        const audio = audioRef.current;
        if (!audio || !duration) return;
        const rect = e.currentTarget.getBoundingClientRect();
        audio.currentTime = ((e.clientX - rect.left) / rect.width) * duration;
    };

    const handleSelectTrack = (idx: number) => {
        shouldPlayRef.current = isPlaying;
        setSelectedIdx(idx);
    };

    return (
        <section className="relative z-10 px-4 md:px-6 lg:px-10 xl:px-16 py-6">
     <div className={`${isDark ? "bg-[#0F0F0F]" : "bg-white"} rounded-xl p-6 max-w-7xl mx-auto`}>
            <audio
                ref={audioRef}
                src={selectedPodcast.audioUrl}
                onTimeUpdate={() => setCurrentTime(audioRef.current?.currentTime ?? 0)}
                onLoadedMetadata={() => setDuration(audioRef.current?.duration ?? 0)}
                onPlay={() => { setIsPlaying(true); shouldPlayRef.current = true; }}
                onPause={() => { setIsPlaying(false); shouldPlayRef.current = false; }}
                onEnded={() => { setIsPlaying(false); shouldPlayRef.current = false; }}
            />

            {/* Heading */}
            <div className="mb-10">
                <h2 className={`text-[24px] font-bold leading-[28.8px] ${titleColor}`}>
                    Market Podcasts
                </h2>
                <p className={`mt-3 text-sm font-normal leading-[24px] tracking-[-0.32px] max-w-[280px] ${subColor}`}>
                    Start your day with quick updates, expert insights, and trading knowledge in minutes.
                </p>
            </div>

            {/* Main Layout */}
            <div className="flex flex-col lg:flex-row gap-5 lg:items-stretch">

                {/* Left — Now Playing Card */}
                <div className={`lg:w-[48%] rounded-2xl px-6 py-5 border ${nowPlayingBg} flex flex-col justify-between gap-5`}>

                    {/* Top row */}
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-[#07B491] tracking-wide">Now Playing ....</span>
                        <span className="text-sm font-bold text-[#07B491]">{selectedPodcast.duration}</span>
                    </div>

                    {/* Title + meta */}
                    <div className="flex flex-col gap-1">
                        <h3 className={`text-base md:text-xl font-bold leading-snug ${titleColor}`}>{selectedPodcast.title}</h3>
                        <div className={`flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs md:text-sm ${subColor}`}>
                            <span>By {selectedPodcast.author}</span>
                            <span className={`w-1 h-1 rounded-full inline-block shrink-0 ${isDark ? "bg-[#555]" : "bg-gray-400"}`} />
                            <span>{selectedPodcast.date}</span>
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="flex items-center gap-4">
                        <SkipBackIcon isDark={isDark} onClick={() => { shouldPlayRef.current = isPlaying; setSelectedIdx((i) => Math.max(0, i - 1)); }} />
                        <button type="button" onClick={handlePlayPause} className="cursor-pointer bg-transparent border-none outline-none p-0 leading-none">
                            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                                <circle cx="24" cy="24" r="24" fill="#07B491" />
                                {isPlaying ? (
                                    <>
                                        <rect x="17" y="15" width="5" height="18" rx="2" fill="white" />
                                        <rect x="26" y="15" width="5" height="18" rx="2" fill="white" />
                                    </>
                                ) : (
                                    <path d="M32 24L20 31V17L32 24Z" fill="white" />
                                )}
                            </svg>
                        </button>
                        <SkipForwardIcon isDark={isDark} onClick={() => { shouldPlayRef.current = isPlaying; setSelectedIdx((i) => Math.min(samplePodcasts.length - 1, i + 1)); }} />
                    </div>

                    {/* Waveform */}
                    <div className="flex items-center gap-2 w-full">
                        <span className="text-[11px] text-gray-400 font-mono shrink-0">{formatTime(currentTime)}</span>
                        <div
                            className="flex-1 flex items-center gap-[2px] h-[36px] cursor-pointer"
                            onClick={handleSeek}
                        >
                            {BARS.map((h, i) => {
                                const filled = i / BARS.length < progress;
                                return (
                                    <div
                                        key={i}
                                        className="flex-1 rounded-full"
                                        style={{
                                            height: `${h}%`,
                                            backgroundColor: filled ? "#07B491" : isDark ? "#3F3F3F" : "#E5E7EB",
                                        }}
                                    />
                                );
                            })}
                        </div>
                        <span className="text-[11px] text-gray-400 font-mono shrink-0">{formatTime(duration)}</span>
                    </div>
                </div>

                {/* Right — Scrollable list */}
                <div className="lg:w-[52%]">
                    <div
                        className="flex flex-col gap-3 overflow-y-auto"
                        style={{
                            maxHeight: "320px",
                            scrollbarWidth: "none",
                            msOverflowStyle: "none",
                            maskImage: "linear-gradient(to bottom, black 75%, transparent 100%)",
                            WebkitMaskImage: "linear-gradient(to bottom, black 75%, transparent 100%)",
                        }}
                    >
                        {samplePodcasts.map((podcast, idx) => {
                            const isActive = idx === selectedIdx;
                            return (
                                <button
                                    key={podcast.id}
                                    onClick={() => handleSelectTrack(idx)}
                                    className={`w-full flex items-center justify-between gap-2 sm:gap-4 px-3 sm:px-5 py-3 sm:py-4 rounded-2xl border transition-all text-left shrink-0 ${isActive ? sideCardActiveBg : sideCardBg}`}
                                >
                                    <div className="flex-1 min-w-0">
                                        <h4 className={`font-bold text-sm leading-snug mb-0.5 truncate ${titleColor}`}>{podcast.title}</h4>
                                        <div className={`text-xs flex flex-wrap items-center gap-x-1.5 gap-y-0.5 ${subColor}`}>
                                            <span>By {podcast.author}</span>
                                            <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-gray-300 shrink-0" />
                                            <span className="whitespace-nowrap">{podcast.date}</span>
                                        </div>
                                        <p className="text-xs font-semibold text-[#07B491] mt-1">{podcast.duration}</p>
                                    </div>
                                    <div className="shrink-0"><PlayIcon /></div>
                                </button>
                            );
                        })}
                    </div>
                </div>

            </div>
            </div>
        </section>
    );
}
