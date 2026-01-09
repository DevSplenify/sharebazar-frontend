"use client";

import React, { useRef, useState, useEffect } from "react";
import AnnouncementTimelineCard from "./AnnouncementTimelineCard";
import SearchAnnouncementsModal from "./SearchAnnouncementsModal";

interface DailyAnnouncement {
    date: string;
    day: string;
    items: {
        type: string;
        count: number;
        color: string;
    }[];
    isSelected?: boolean;
}

const dailyAnnouncements: DailyAnnouncement[] = [
    {
        date: "15 Nov",
        day: "Mon",
        items: [
            { type: "Financial Results", count: 5, color: "bg-primary" },
            { type: "Board Meetings", count: 12, color: "bg-red-500" },
            { type: "Payouts", count: 8, color: "bg-yellow-500" },
        ],
    },
    {
        date: "14 Nov",
        day: "Sun",
        items: [
            { type: "Financial Results", count: 3, color: "bg-primary" },
            { type: "Payouts", count: 6, color: "bg-yellow-500" },
        ],
    },
    {
        date: "13 Nov",
        day: "Sat",
        items: [],
    },
    {
        date: "12 Nov",
        day: "Fri",
        items: [
            { type: "Financial Results", count: 4, color: "bg-primary" },
            { type: "Board Meetings", count: 10, color: "bg-red-500" },
            { type: "Payouts", count: 9, color: "bg-yellow-500" },
        ],
        isSelected: true,
    },
    {
        date: "11 Nov",
        day: "Thu",
        items: [
            { type: "Financial Results", count: 4, color: "bg-primary" },
            { type: "Board Meetings", count: 10, color: "bg-red-500" },
            { type: "Payouts", count: 9, color: "bg-yellow-500" },
        ],
    },
    {
        date: "10 Nov",
        day: "Wed",
        items: [],
    },
    {
        date: "09 Nov",
        day: "Tue",
        items: [
            { type: "Financial Results", count: 4, color: "bg-primary" },
            { type: "Board Meetings", count: 10, color: "bg-red-500" },
            { type: "Payouts", count: 9, color: "bg-yellow-500" },
        ],
    },
    {
        date: "08 Nov",
        day: "Mon",
        items: [
            { type: "Financial Results", count: 4, color: "bg-primary" },
        ],
    },
    {
        date: "07 Nov",
        day: "Sun",
        items: [
            { type: "Board Meetings", count: 7, color: "bg-red-500" },
            { type: "Payouts", count: 5, color: "bg-yellow-500" },
        ],
    },
    {
        date: "06 Nov",
        day: "Sat",
        items: [
            { type: "Financial Results", count: 6, color: "bg-primary" },
            { type: "Board Meetings", count: 8, color: "bg-red-500" },
        ],
    },
    {
        date: "05 Nov",
        day: "Fri",
        items: [],
    },
    {
        date: "04 Nov",
        day: "Thu",
        items: [
            { type: "Financial Results", count: 3, color: "bg-primary" },
            { type: "Payouts", count: 11, color: "bg-yellow-500" },
        ],
    },
    {
        date: "03 Nov",
        day: "Wed",
        items: [
            { type: "Financial Results", count: 7, color: "bg-primary" },
            { type: "Board Meetings", count: 5, color: "bg-red-500" },
            { type: "Payouts", count: 4, color: "bg-yellow-500" },
        ],
    },
];

interface TimelineSectionProps {
    onChevronStateChange?: (state: { isAtBottom: boolean; showChevron: boolean; handleClick: () => void }) => void;
}

export default function TimelineSection({ onChevronStateChange }: TimelineSectionProps) {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [isAtBottom, setIsAtBottom] = useState(false);
    const [showChevron, setShowChevron] = useState(true);
    const [showSearchModal, setShowSearchModal] = useState(false);

    // Check if we can scroll more
    const checkScrollPosition = () => {
        if (scrollContainerRef.current) {
            const container = scrollContainerRef.current;
            const atBottom = container.scrollHeight - container.scrollTop <= container.clientHeight + 10; // 10px threshold
            const atTop = container.scrollTop <= 10;
            setIsAtBottom(atBottom);
            setShowChevron(!atTop || !atBottom); // Show chevron if not at top or not at bottom
        }
    };

    // Scroll down by approximately one card height
    const scrollDown = () => {
        if (scrollContainerRef.current) {
            const container = scrollContainerRef.current;
            const cardHeight = 120; // Approximate height of one card including spacing
            const newScrollTop = container.scrollTop + cardHeight;
            const maxScroll = container.scrollHeight - container.clientHeight;
            
            container.scrollTo({
                top: Math.min(newScrollTop, maxScroll),
                behavior: 'smooth'
            });
            
            // Check position after scroll animation
            setTimeout(checkScrollPosition, 500);
        }
    };

    // Scroll to top
    const scrollToTop = () => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            setTimeout(checkScrollPosition, 500);
        }
    };

    // Handle chevron click
    const handleChevronClick = () => {
        if (isAtBottom) {
            scrollToTop();
        } else {
            scrollDown();
        }
    };

    // Check scroll position on mount and scroll events
    useEffect(() => {
        checkScrollPosition();
        const container = scrollContainerRef.current;
        if (container) {
            container.addEventListener('scroll', checkScrollPosition);
            return () => container.removeEventListener('scroll', checkScrollPosition);
        }
    }, []);

    // Expose chevron state to parent
    useEffect(() => {
        if (onChevronStateChange) {
            onChevronStateChange({
                isAtBottom,
                showChevron,
                handleClick: handleChevronClick
            });
        }
    }, [isAtBottom, showChevron, onChevronStateChange]);

    return (
        <div className="w-full flex-1 min-h-0 flex flex-col">
            {/* Search Input */}
            <div className="mb-4 shrink-0">
                <div className="flex items-center border border-primary gap-2 bg-[#f2e9fd] rounded-full pl-4 pr-3 py-1.5">
                    {/* Star Icon */}
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M7.11088 15.5174C6.73588 15.5174 6.47338 15.3899 6.31588 15.2699C6.01588 15.0524 5.55088 14.4899 5.84338 13.2299L6.27086 11.3849C6.30836 11.2274 6.22587 10.9424 6.11337 10.8224L4.62087 9.32993C3.83337 8.54243 3.90087 7.85992 4.00587 7.52242C4.11087 7.18492 4.45587 6.59242 5.55087 6.40492L7.46338 6.08992C7.60588 6.06742 7.83837 5.89493 7.89837 5.76743L8.95587 3.65242C9.46587 2.63242 10.1409 2.48242 10.5009 2.48242C10.8609 2.48242 11.5359 2.63242 12.0459 3.65242L13.1034 5.76743C13.1709 5.89493 13.3959 6.06742 13.5384 6.08992L15.4509 6.40492C16.5459 6.58492 16.8909 7.18492 16.9959 7.52242C17.1009 7.85992 17.1684 8.54243 16.3809 9.32993L14.8884 10.8224C14.7759 10.9349 14.6934 11.2274 14.7309 11.3849L15.1584 13.2299C15.4509 14.4974 14.9859 15.0524 14.6859 15.2699C14.3859 15.4874 13.7184 15.7649 12.5934 15.0974L10.8009 14.0324C10.6509 13.9424 10.3359 13.9424 10.1859 14.0324L8.39337 15.0974C7.87587 15.4124 7.44088 15.5174 7.11088 15.5174ZM10.5009 3.60742C10.3809 3.60742 10.1634 3.74992 9.96087 4.15492L8.90337 6.26992C8.67837 6.72742 8.14587 7.11743 7.64337 7.19993L5.73088 7.51493C5.30338 7.58993 5.10838 7.74743 5.07088 7.86743C5.03338 7.98743 5.10087 8.22743 5.40837 8.53493L6.90088 10.0274C7.28338 10.4099 7.48588 11.1074 7.36588 11.6324L6.93837 13.4774C6.81087 14.0099 6.89336 14.2949 6.97586 14.3624C7.05836 14.4224 7.35837 14.4149 7.82337 14.1299L9.62336 13.0649C10.1259 12.7649 10.8834 12.7649 11.3784 13.0649L13.1709 14.1299C13.6434 14.4074 13.9434 14.4224 14.0259 14.3624C14.1084 14.3024 14.1909 14.0174 14.0634 13.4774L13.6359 11.6324C13.5159 11.0999 13.7109 10.4099 14.1009 10.0274L15.5934 8.53493C15.9009 8.22743 15.9684 7.97993 15.9309 7.86743C15.8934 7.75493 15.6984 7.58993 15.2709 7.51493L13.3584 7.19993C12.8559 7.11743 12.3234 6.72742 12.0984 6.26992L11.0409 4.15492C10.8384 3.74992 10.6209 3.60742 10.5009 3.60742Z" fill="#8025EC" />
                        <path d="M6 4.3125H1.5C1.1925 4.3125 0.9375 4.0575 0.9375 3.75C0.9375 3.4425 1.1925 3.1875 1.5 3.1875H6C6.3075 3.1875 6.5625 3.4425 6.5625 3.75C6.5625 4.0575 6.3075 4.3125 6 4.3125Z" fill="#8025EC" />
                        <path d="M3.75 14.8125H1.5C1.1925 14.8125 0.9375 14.5575 0.9375 14.25C0.9375 13.9425 1.1925 13.6875 1.5 13.6875H3.75C4.0575 13.6875 4.3125 13.9425 4.3125 14.25C4.3125 14.5575 4.0575 14.8125 3.75 14.8125Z" fill="#8025EC" />
                        <path d="M2.25 9.5625H1.5C1.1925 9.5625 0.9375 9.3075 0.9375 9C0.9375 8.6925 1.1925 8.4375 1.5 8.4375H2.25C2.5575 8.4375 2.8125 8.6925 2.8125 9C2.8125 9.3075 2.5575 9.5625 2.25 9.5625Z" fill="#8025EC" />
                    </svg>

                    {/* Input */}
                    <input
                        type="text"
                        placeholder="Write prompt to search I"
                        className="flex-1 bg-transparent text-sm text-gray-700 placeholder-[#202124] outline-none"
                    />

                    {/* Search Button */}
                    <button 
                        onClick={() => setShowSearchModal(true)}
                        className="px-3 py-1.5 bg-[#8025EC] text-white rounded-full text-xs font-base hover:bg-[#6b1fc4] transition-colors"
                    >
                        Search
                    </button>
                </div>
            </div>

            {/* Date Range */}
            <div className="mb-6 shrink-0">
                <div className="flex items-center justify-between bg-white border border-gray-200 rounded-full px-5 py-1.5">
                    {/* Date Text */}
                    <span className="text-sm text-[#010409]">Nov,02 2025 - Nov,12 2025</span>

                    {/* Calendar Icon */}
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5.33398 3.83398C5.06065 3.83398 4.83398 3.60732 4.83398 3.33398V1.33398C4.83398 1.06065 5.06065 0.833984 5.33398 0.833984C5.60732 0.833984 5.83398 1.06065 5.83398 1.33398V3.33398C5.83398 3.60732 5.60732 3.83398 5.33398 3.83398Z" fill="#010409" />
                        <path d="M10.666 3.83398C10.3927 3.83398 10.166 3.60732 10.166 3.33398V1.33398C10.166 1.06065 10.3927 0.833984 10.666 0.833984C10.9393 0.833984 11.166 1.06065 11.166 1.33398V3.33398C11.166 3.60732 10.9393 3.83398 10.666 3.83398Z" fill="#010409" />
                        <path d="M13.6673 6.56055H2.33398C2.06065 6.56055 1.83398 6.33388 1.83398 6.06055C1.83398 5.78721 2.06065 5.56055 2.33398 5.56055H13.6673C13.9407 5.56055 14.1673 5.78721 14.1673 6.06055C14.1673 6.33388 13.9407 6.56055 13.6673 6.56055Z" fill="#010409" />
                        <path d="M10.6667 15.1673H5.33333C2.9 15.1673 1.5 13.7673 1.5 11.334V5.66732C1.5 3.23398 2.9 1.83398 5.33333 1.83398H10.6667C13.1 1.83398 14.5 3.23398 14.5 5.66732V11.334C14.5 13.7673 13.1 15.1673 10.6667 15.1673ZM5.33333 2.83398C3.42667 2.83398 2.5 3.76065 2.5 5.66732V11.334C2.5 13.2407 3.42667 14.1673 5.33333 14.1673H10.6667C12.5733 14.1673 13.5 13.2407 13.5 11.334V5.66732C13.5 3.76065 12.5733 2.83398 10.6667 2.83398H5.33333Z" fill="#010409" />
                        <path d="M5.66667 9.66733C5.58 9.66733 5.49333 9.64733 5.41333 9.614C5.33333 9.58067 5.26001 9.53399 5.19334 9.47399C5.13334 9.40732 5.08666 9.334 5.05332 9.254C5.01999 9.174 5 9.08733 5 9.00066C5 8.82733 5.07334 8.654 5.19334 8.52733C5.26001 8.46733 5.33333 8.42065 5.41333 8.38732C5.53333 8.33398 5.66667 8.32065 5.80001 8.34732C5.84001 8.35398 5.88 8.36732 5.92 8.38732C5.96 8.40065 6 8.42067 6.04 8.44733C6.07333 8.474 6.10666 8.50066 6.13999 8.52733C6.16666 8.56066 6.19999 8.59399 6.21999 8.62733C6.24666 8.66733 6.26668 8.70732 6.28001 8.74732C6.30001 8.78732 6.31334 8.82732 6.32001 8.86732C6.32667 8.91398 6.33333 8.95399 6.33333 9.00066C6.33333 9.17399 6.25999 9.34732 6.13999 9.47399C6.01333 9.59399 5.84 9.66733 5.66667 9.66733Z" fill="#010409" />
                        <path d="M8.00065 9.66658C7.82732 9.66658 7.65399 9.59324 7.52732 9.47324C7.50066 9.43991 7.47399 9.40658 7.44733 9.37325C7.42066 9.33325 7.40064 9.29325 7.38731 9.25325C7.36731 9.21325 7.35398 9.17326 7.34731 9.13326C7.34064 9.08659 7.33398 9.04658 7.33398 8.99992C7.33398 8.91325 7.35398 8.82658 7.38731 8.74658C7.42064 8.66658 7.46732 8.59325 7.52732 8.52659C7.71399 8.33992 8.01399 8.27991 8.25399 8.38657C8.34065 8.41991 8.40731 8.46659 8.47398 8.52659C8.59398 8.65325 8.66732 8.82658 8.66732 8.99992C8.66732 9.04658 8.66066 9.08659 8.65399 9.13326C8.64733 9.17326 8.63399 9.21325 8.61399 9.25325C8.60066 9.29325 8.58064 9.33325 8.55398 9.37325C8.52731 9.40658 8.50065 9.43991 8.47398 9.47324C8.40731 9.53324 8.34065 9.57992 8.25399 9.61326C8.17399 9.64659 8.08732 9.66658 8.00065 9.66658Z" fill="#010409" />
                        <path d="M5.66667 12.0006C5.58 12.0006 5.49333 11.9806 5.41333 11.9472C5.33333 11.9139 5.26001 11.8672 5.19334 11.8072C5.13334 11.7406 5.08666 11.6739 5.05332 11.5872C5.01999 11.5072 5 11.4206 5 11.3339C5 11.1606 5.07334 10.9872 5.19334 10.8606C5.26001 10.8006 5.33333 10.7539 5.41333 10.7206C5.66 10.6139 5.95333 10.6739 6.13999 10.8606C6.16666 10.8939 6.19999 10.9272 6.21999 10.9606C6.24666 11.0006 6.26668 11.0406 6.28001 11.0806C6.30001 11.1206 6.31334 11.1606 6.32001 11.2072C6.32667 11.2472 6.33333 11.2939 6.33333 11.3339C6.33333 11.5072 6.25999 11.6806 6.13999 11.8072C6.01333 11.9272 5.84 12.0006 5.66667 12.0006Z" fill="#010409" />
                    </svg>

                </div>
            </div>

            {/* Daily Announcements List */}
            <div className="relative flex-1 min-h-0">
                <div ref={scrollContainerRef} className="space-y-3 h-full overflow-y-auto scrollbar-hide ">
                    {dailyAnnouncements.map((announcement, index) => (
                        <AnnouncementTimelineCard
                            key={index}
                            date={announcement.date}
                            day={announcement.day}
                            items={announcement.items}
                            isSelected={announcement.isSelected}
                        />
                    ))}
                </div>
            </div>

            {/* Search Announcements Modal */}
            <SearchAnnouncementsModal 
                isOpen={showSearchModal} 
                onClose={() => setShowSearchModal(false)} 
            />
        </div>
    );
}

