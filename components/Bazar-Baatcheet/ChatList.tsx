"use client";

import React, { useState } from "react";
import ChatListItem from "./ChatListItem";
import { BOPIcon, HASCOLIcon, PAELIcon, ABCDIcon } from "@components/Svgs/StockName/StockName";
import { SphereIcon } from "@components/Svgs/Ai-Svg/AiChatIcons";

// Search Icon
const SearchIcon = () => (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5.35742 0C6.78758 7.25504e-05 8.13391 0.557034 9.14453 1.56934C10.1552 2.58184 10.7139 3.92528 10.7139 5.35742C10.7138 6.55364 10.3249 7.69086 9.60547 8.62109L14.2432 13.2588C14.2567 13.2724 14.2671 13.2889 14.2744 13.3066C14.2817 13.3243 14.2861 13.3432 14.2861 13.3623C14.2861 13.3815 14.2818 13.4012 14.2744 13.4189C14.2671 13.4364 14.2565 13.4524 14.2432 13.4658L13.4639 14.2432C13.4504 14.2565 13.4345 14.2671 13.417 14.2744C13.3992 14.2818 13.3796 14.2861 13.3604 14.2861C13.3412 14.2861 13.3223 14.2817 13.3047 14.2744C13.2869 14.2671 13.2704 14.2568 13.2568 14.2432L8.62012 9.60742C7.68983 10.3252 6.55375 10.7138 5.35742 10.7139C3.92528 10.7139 2.58005 10.157 1.56934 9.14453C0.558819 8.13391 7.27828e-05 6.78758 0 5.35742C0 3.92528 0.556836 2.58005 1.56934 1.56934C2.58005 0.558622 3.92706 0 5.35742 0ZM5.35742 1.35742C4.28957 1.35742 3.28546 1.77296 2.52832 2.52832C1.77296 3.28368 1.35742 4.28957 1.35742 5.35742C1.35749 6.42508 1.77316 7.42849 2.52832 8.18555C3.28546 8.9409 4.28957 9.35742 5.35742 9.35742C6.42517 9.35735 7.42847 8.94084 8.18555 8.18555C8.94084 7.43026 9.35735 6.42518 9.35742 5.35742C9.35742 4.28957 8.9409 3.28546 8.18555 2.52832C7.43028 1.77138 6.42508 1.35749 5.35742 1.35742Z" fill="#010409"/>
    </svg>
);

// Wrapper components for StockName icons to accept width/height props like SphereIcon
// These ensure all icons appear the same size (40x40) regardless of their original SVG dimensions
const IconWrapper = ({ children, width = 40, height = 40 }: { children: React.ReactNode; width?: number; height?: number }) => {
    const uniqueId = `icon-${Math.random().toString(36).substr(2, 9)}`;
    
    return (
        <>
            <style dangerouslySetInnerHTML={{
                __html: `
                    #${uniqueId} svg {
                        width: ${width}px !important;
                        height: ${height}px !important;
                        max-width: ${width}px !important;
                        max-height: ${height}px !important;
                    }
                `
            }} />
            <div 
                id={uniqueId}
                style={{ 
                    width: `${width}px`, 
                    height: `${height}px`, 
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                }}
            >
                {children}
            </div>
        </>
    );
};

const BOPIconSized = ({ width = 40, height = 40 }: { width?: number; height?: number }) => (
    <IconWrapper width={width} height={height}>
        <BOPIcon />
    </IconWrapper>
);

const HASCOLIconSized = ({ width = 40, height = 40 }: { width?: number; height?: number }) => (
    <IconWrapper width={width} height={height}>
        <HASCOLIcon />
    </IconWrapper>
);

const ABCDIconSized = ({ width = 40, height = 40 }: { width?: number; height?: number }) => (
    <IconWrapper width={width} height={height}>
        <ABCDIcon />
    </IconWrapper>
);

const PAELIconSized = ({ width = 40, height = 40 }: { width?: number; height?: number }) => (
    <IconWrapper width={width} height={height}>
        <PAELIcon />
    </IconWrapper>
);

// Chat data with icon components - all icons with width={40} height={40} props
const chatListData = [
    {
        id: 1,
        icon: <SphereIcon width={40} height={40} />,
        iconComponent: () => <SphereIcon width={40} height={40} />,
        title: "Bazaar AI",
        timestamp: "03:30PM",
        description: "When do you release the coded...",
        isActive: true,
    },
    {
        id: 2,
        icon: <BOPIconSized width={40} height={40} />,
        iconComponent: () => <BOPIconSized width={40} height={40} />,
        title: "BOP Stocks",
        timestamp: "10:00AM",
        description: "How do we interpret the recent fluctuations?",
        isActive: true,
    },
    {
        id: 3,
        icon: <BOPIconSized width={40} height={40} />,
        iconComponent: () => <BOPIconSized width={40} height={40} />,
        title: "BOP Stocks",
        timestamp: "10:00AM",
        description: "How do we interpret the recent fluctuations?",
        isActive: true,
    },
    {
        id: 4,
        icon: <HASCOLIconSized width={40} height={40} />,
        iconComponent: () => <HASCOLIconSized width={40} height={40} />,
        title: "HASCOL News",
        timestamp: "10:15AM",
        description: "What indicators should we consider moving forward?",
        isActive: false,
    },
    {
        id: 5,
        icon: <ABCDIconSized width={40} height={40} />,
        iconComponent: () => <ABCDIconSized width={40} height={40} />,
        title: "ABCD Stock",
        timestamp: "10:30AM",
        description: "What are the potential risks in the current climate?",
        isActive: false,
    },
    {
        id: 6,
        icon: <PAELIconSized width={40} height={40} />,
        iconComponent: () => <PAELIconSized width={40} height={40} />,
        title: "PAEL News",
        timestamp: "10:45AM",
        description: "Which sectors are positioned for growth?",
        isActive: false,
    },
    {
        id: 7,
        icon: <PAELIconSized width={40} height={40} />,
        iconComponent: () => <PAELIconSized width={40} height={40} />,
        title: "PAEL News",
        timestamp: "10:45AM",
        description: "Which sectors are positioned for growth?",
        isActive: false,
    },
    {
        id: 8,
        icon: <PAELIconSized width={40} height={40} />,
        iconComponent: () => <PAELIconSized width={40} height={40} />,
        title: "PAEL News",
        timestamp: "10:45AM",
        description: "Which sectors are positioned for growth?",
        isActive: false,
    },
];

export interface ChatListProps {
    selectedChatId?: number;
    onChatSelect: (chat: typeof chatListData[0]) => void;
}

export default function ChatList({ selectedChatId, onChatSelect }: ChatListProps) {
    const [searchQuery, setSearchQuery] = useState("");

    return (
        <div className="w-full h-full flex flex-col bg-white ">
            {/* Search Input - Aligned with right panel header (same row as logo) */}
            <div >
                <div className="flex items-center bg-white border border-[#dadce0] rounded-full px-4">
                    <input
                        type="text"
                        placeholder="Search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="outline-none py-1 text-sm flex-1 bg-transparent text-[#80868B] placeholder:text-black"
                    />
                    <div className="self-stretch w-px bg-gray-200 mx-3" />
                    <SearchIcon />
                </div>
            </div>

            {/* Chat List - Scrollable */}
            <div className="flex-1 overflow-y-auto scrollbar-hide pt-4 px-2">
                <div className="space-y-1">
                    {chatListData.map((chat) => (
                        <ChatListItem
                            key={chat.id}
                            icon={chat.icon}
                            title={chat.title}
                            timestamp={chat.timestamp}
                            description={chat.description}
                            isActive={chat.isActive}
                            isSelected={selectedChatId === chat.id}
                            onClick={() => onChatSelect(chat)}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}

