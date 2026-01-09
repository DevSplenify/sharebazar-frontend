"use client";

import React from "react";
import { useRouter } from "next/navigation";
import AnnouncementCard from "./AnnouncementCard";
import AnnouncementsTable, { financialColumns, boardMeetingsColumns, shareholderMeetingsColumns, payoutsColumns, financialData, boardMeetingsData, shareholderMeetingsData, payoutsData } from "./FinancialResultsTable";

// Search Icon (from NavBar)
const SearchIcon = () => (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5.35742 0C6.78758 7.25504e-05 8.13391 0.557034 9.14453 1.56934C10.1552 2.58184 10.7139 3.92528 10.7139 5.35742C10.7138 6.55364 10.3249 7.69086 9.60547 8.62109L14.2432 13.2588C14.2567 13.2724 14.2671 13.2889 14.2744 13.3066C14.2817 13.3243 14.2861 13.3432 14.2861 13.3623C14.2861 13.3815 14.2818 13.4012 14.2744 13.4189C14.2671 13.4364 14.2565 13.4524 14.2432 13.4658L13.4639 14.2432C13.4504 14.2565 13.4345 14.2671 13.417 14.2744C13.3992 14.2818 13.3796 14.2861 13.3604 14.2861C13.3412 14.2861 13.3223 14.2817 13.3047 14.2744C13.2869 14.2671 13.2704 14.2568 13.2568 14.2432L8.62012 9.60742C7.68983 10.3252 6.55375 10.7138 5.35742 10.7139C3.92528 10.7139 2.58005 10.157 1.56934 9.14453C0.558819 8.13391 7.27828e-05 6.78758 0 5.35742C0 3.92528 0.556836 2.58005 1.56934 1.56934C2.58005 0.558622 3.92706 0 5.35742 0ZM5.35742 1.35742C4.28957 1.35742 3.28546 1.77296 2.52832 2.52832C1.77296 3.28368 1.35742 4.28957 1.35742 5.35742C1.35749 6.42508 1.77316 7.42849 2.52832 8.18555C3.28546 8.9409 4.28957 9.35742 5.35742 9.35742C6.42517 9.35735 7.42847 8.94084 8.18555 8.18555C8.94084 7.43026 9.35735 6.42518 9.35742 5.35742C9.35742 4.28957 8.9409 3.28546 8.18555 2.52832C7.43028 1.77138 6.42508 1.35749 5.35742 1.35742Z" fill="#010409"/>
    </svg>
);

const filterButtons = [
    { label: "All Announcements", route: "/bazar-announcements/all", dot: null },
    { label: "Financial Results", route: "/bazar-announcements/financial", dot: "bg-primary" },
    { label: "Board Meetings", route: "/bazar-announcements/board", dot: "bg-green-500" },
    { label: "Shareholder Meetings", route: "/bazar-announcements/shareholder", dot: "bg-red-500" },
    { label: "Payouts", route: "/bazar-announcements/payouts", dot: "bg-yellow-500" },
];

// Sample announcements data for different categories
const allAnnouncements = [
    // Board Meetings
    {
        companyName: "Bank Of Punjab",
        date: "Nov 5, 2025",
        time: "4:00 am",
        category: "Board Meetings",
        categoryColor: "bg-green-100 text-green-700",
        title: "Announcement",
        content: "We are pleased to announce a Board Meeting of the Bank of Punjab scheduled for November 25, 2025, at 4:00 AM. All board members are encouraged to attend as we will discuss important matters.",
        highlightedText: ["November 25, 2025", "4:00 AM"],
    },
    {
        companyName: "Bank Of Punjab",
        date: "Nov 5, 2025",
        time: "4:00 am",
        category: "Board Meetings",
        categoryColor: "bg-green-100 text-green-700",
        title: "Announcement",
        content: "We are pleased to announce a Board Meeting of the Bank of Punjab scheduled for November 25, 2025, at 4:00 AM. All board members are encouraged to attend as we will discuss important matters.",
        highlightedText: ["November 25, 2025", "4:00 AM"],
    },
    // Financial Results
    {
        companyName: "Tech Solutions Ltd",
        date: "Nov 6, 2025",
        time: "10:00 am",
        category: "Financial Results",
        categoryColor: "bg-purple-100 text-purple-700",
        title: "Quarterly Results",
        content: "Tech Solutions Ltd announces its Q3 financial results for the period ending September 30, 2025. The company reported a revenue of $50 million, representing a 25% increase from the previous quarter.",
        highlightedText: ["September 30, 2025", "$50 million", "25%"],
    },
    {
        companyName: "Global Industries",
        date: "Nov 7, 2025",
        time: "2:00 pm",
        category: "Financial Results",
        categoryColor: "bg-purple-100 text-purple-700",
        title: "Annual Report",
        content: "Global Industries releases its annual financial report for fiscal year 2025. The company achieved record profits of $200 million, with significant growth in all major segments.",
        highlightedText: ["fiscal year 2025", "$200 million"],
    },
    // Shareholder Meetings
    {
        companyName: "Innovation Corp",
        date: "Nov 8, 2025",
        time: "11:00 am",
        category: "Shareholder Meetings",
        categoryColor: "bg-red-100 text-red-700",
        title: "Annual General Meeting",
        content: "Innovation Corp invites all shareholders to attend the Annual General Meeting scheduled for December 15, 2025, at 11:00 AM. Important matters including dividend distribution will be discussed.",
        highlightedText: ["December 15, 2025", "11:00 AM"],
    },
    // Payouts
    {
        companyName: "Dividend Plus Inc",
        date: "Nov 9, 2025",
        time: "9:00 am",
        category: "Payouts",
        categoryColor: "bg-yellow-100 text-yellow-700",
        title: "Dividend Announcement",
        content: "Dividend Plus Inc announces a dividend payout of Rs 5 per share, payable on December 1, 2025. Shareholders registered as of November 20, 2025 will be eligible for this dividend.",
        highlightedText: ["Rs 5 per share", "December 1, 2025", "November 20, 2025"],
    },
    {
        companyName: "Profit Share Ltd",
        date: "Nov 10, 2025",
        time: "3:00 pm",
        category: "Payouts",
        categoryColor: "bg-yellow-100 text-yellow-700",
        title: "Bonus Distribution",
        content: "Profit Share Ltd declares a bonus issue of 1:2 ratio. Shareholders will receive one bonus share for every two shares held. The record date is November 25, 2025.",
        highlightedText: ["1:2 ratio", "November 25, 2025"],
    },
];

interface AnnouncementsListProps {
    activeFilter: string;
}

export default function AnnouncementsList({ activeFilter }: AnnouncementsListProps) {
    const router = useRouter();

    // Filter announcements based on active filter
    const filteredAnnouncements = activeFilter === "All Announcements"
        ? allAnnouncements
        : allAnnouncements.filter(announcement => announcement.category === activeFilter);

    // Handle filter button click - navigate to route
    const handleFilterClick = (route: string) => {
        router.push(route);
    };

    // Get date title for Financial Results
    const getDateTitle = () => {
        const date = new Date();
        const day = date.getDate();
        const month = date.toLocaleString('default', { month: 'short' });
        return `${day} ${month}, Announcements`;
    };

    return (
        <div className="w-full h-full flex flex-col">
            {/* Title - Only show for Financial Results */}
            {activeFilter === "Financial Results" && (
                <h2 className="text-xl font-bold text-gray-900 mb-4 shrink-0">{getDateTitle()}</h2>
            )}

            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2 mb-4 shrink-0">
                {filterButtons.map((filter, index) => (
                    <button
                        key={index}
                        onClick={() => handleFilterClick(filter.route)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                            activeFilter === filter.label
                                ? "bg-primary text-white"
                                : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
                        }`}
                    >
                        {filter.dot && (
                            <div className={`w-2 h-2 rounded-full ${activeFilter === filter.label ? "bg-white" : filter.dot}`} />
                        )}
                        {filter.label}
                    </button>
                ))}
            </div>

            {/* Search Bar - Below filter buttons */}
            <div className="mb-6 shrink-0">
                <div className="flex items-center bg-white border border-[#dadce0] rounded-full px-4">
                    <input
                        type="text"
                        placeholder="Search"
                        className="outline-none py-1.5 text-sm w-full bg-transparent text-[#80868B] placeholder:text-black"
                    />
                    <div className="self-stretch w-px bg-gray-200 mx-3" />
                    <SearchIcon />
                </div>
            </div>

            {/* Conditional Rendering: Table for Financial Results, Board Meetings, Shareholder Meetings, and Payouts, Cards for others */}
            {activeFilter === "Financial Results" ? (
                <div className="flex-1 min-h-0 overflow-y-auto scrollbar-hide">
                    <AnnouncementsTable type="financial" data={financialData} columns={financialColumns} />
                </div>
            ) : activeFilter === "Board Meetings" ? (
                <div className="flex-1 min-h-0 overflow-y-auto scrollbar-hide">
                    <AnnouncementsTable type="board-meetings" data={boardMeetingsData} columns={boardMeetingsColumns} />
                </div>
            ) : activeFilter === "Shareholder Meetings" ? (
                <div className="flex-1 min-h-0 overflow-y-auto scrollbar-hide">
                    <AnnouncementsTable type="shareholder-meetings" data={shareholderMeetingsData} columns={shareholderMeetingsColumns} />
                </div>
            ) : activeFilter === "Payouts" ? (
                <div className="flex-1 min-h-0 overflow-y-auto scrollbar-hide">
                    <AnnouncementsTable type="payouts" data={payoutsData} columns={payoutsColumns} />
                </div>
            ) : (
                <div className="flex-1 min-h-0 overflow-y-auto scrollbar-hide space-y-4">
                    {filteredAnnouncements.length > 0 ? (
                        filteredAnnouncements.map((announcement, index) => (
                            <AnnouncementCard
                                key={index}
                                companyName={announcement.companyName}
                                date={announcement.date}
                                time={announcement.time}
                                category={announcement.category}
                                categoryColor={announcement.categoryColor}
                                title={announcement.title}
                                content={announcement.content}
                                highlightedText={announcement.highlightedText}
                            />
                        ))
                    ) : (
                        <div className="text-center py-12 text-gray-500">
                            <p>No announcements found for this category.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

