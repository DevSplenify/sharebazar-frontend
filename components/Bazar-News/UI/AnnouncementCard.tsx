"use client";

import React from "react";
import { useRouter } from "next/navigation";

export interface AnnouncementCardProps {
    /** Company or topic name */
    companyName: string;
    /** Company icon component or image URL */
    companyIcon?: React.ReactNode | string;
    /** Tag text displayed at top-left of purple box (e.g., "High Volume", "Low Price") */
    tag: string;
    /** Main headline text */
    headline: string;
    /** Detailed description text */
    description: string;
    /** Views count (e.g., "1M Views") */
    views: string;
    /** Callback when card is clicked */
    onClick?: () => void;
    /** Additional className for the card container */
    className?: string;
}

/**
 * Reusable AnnouncementCard component for displaying important announcements
 * 
 * @example
 * ```tsx
 * <AnnouncementCard
 *   companyName="CNERGY"
 *   companyIcon={<CNERGYIcon />}
 *   tag="High Volume"
 *   headline="CNERGY's stock price has been on an upward trend..."
 *   description="Detailed description text here..."
 *   views="1M Views"
 * />
 * ```
 */
export default function AnnouncementCard({
    companyName,
    companyIcon,
    tag,
    headline,
    description,
    views,
    onClick,
    className = "",
}: AnnouncementCardProps) {
    const router = useRouter();

    // Default company icon (circular with first letter)
    const defaultIcon = (
        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
            <span className="text-gray-700 font-bold text-sm">
                {companyName.charAt(0).toUpperCase()}
            </span>
        </div>
    );

    // Handle eye icon click - navigate to article details
    const handleEyeIconClick = (e: React.MouseEvent) => {
        e.stopPropagation(); // Prevent card onClick from firing
        router.push("/bazar-news/article-details");
    };

    const renderIcon = () => {
        if (companyIcon) {
            if (typeof companyIcon === "string") {
                return (
                    <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center shrink-0 overflow-hidden">
                        <img
                            src={companyIcon}
                            alt={companyName}
                            className="w-full h-full object-cover"
                        />
                    </div>
                );
            }
            // Wrap SVG icon in rounded gray background
            return (
                <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center shrink-0 p-1.5">
                    {companyIcon}
                </div>
            );
        }
        return defaultIcon;
    };

    return (
        <div
            className={`bg-[#f8f9fa] border border-[#DADCE0] rounded-lg p-4 flex flex-col cursor-pointer transition-shadow ${className}`}
            onClick={onClick}
        >
            {/* Header with Company Icon and Name */}
            <div className="flex items-center gap-3 mb-3">
                {renderIcon()}
                <h3 className="text-sm font-bold text-gray-900">{companyName}</h3>
            </div>

            {/* Purple Box Content */}
            <div className="bg-[#8025EC] rounded-lg p-4 flex flex-col gap-3">
                {/* Tag */}
                <div className="flex items-start justify-between">
                    <span className="px-2.5 py-2 bg-white backdrop-blur-sm rounded-full text-xs font-medium text-primary">
                        {tag}
                    </span>
                </div>

                {/* Headline */}
                <h4 className="text-sm font-base text-white leading-tight">
                    {headline}
                </h4>

                {/* Description */}
                <p className="text-sm text-[#D8BBF9] leading-relaxed line-clamp-3">
                    {description}
                </p>

                {/* Views Count */}
                <div className="flex items-center gap-1.5 mt-1">
                    <svg 
                        width="24" 
                        height="24" 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        xmlns="http://www.w3.org/2000/svg"
                        onClick={handleEyeIconClick}
                        className="cursor-pointer hover:opacity-80 transition-opacity"
                    >
                        <path fillRule="evenodd" clipRule="evenodd" d="M12 8.25C9.92893 8.25 8.25 9.92893 8.25 12C8.25 14.0711 9.92893 15.75 12 15.75C14.0711 15.75 15.75 14.0711 15.75 12C15.75 9.92893 14.0711 8.25 12 8.25ZM9.75 12C9.75 10.7574 10.7574 9.75 12 9.75C13.2426 9.75 14.25 10.7574 14.25 12C14.25 13.2426 13.2426 14.25 12 14.25C10.7574 14.25 9.75 13.2426 9.75 12Z" fill="white" />
                        <path fillRule="evenodd" clipRule="evenodd" d="M12 3.25C7.48587 3.25 4.44529 5.9542 2.68057 8.24686L2.64874 8.2882C2.24964 8.80653 1.88206 9.28392 1.63269 9.8484C1.36564 10.4529 1.25 11.1117 1.25 12C1.25 12.8883 1.36564 13.5471 1.63269 14.1516C1.88206 14.7161 2.24964 15.1935 2.64875 15.7118L2.68057 15.7531C4.44529 18.0458 7.48587 20.75 12 20.75C16.5141 20.75 19.5547 18.0458 21.3194 15.7531L21.3512 15.7118C21.7504 15.1935 22.1179 14.7161 22.3673 14.1516C22.6344 13.5471 22.75 12.8883 22.75 12C22.75 11.1117 22.6344 10.4529 22.3673 9.8484C22.1179 9.28391 21.7504 8.80652 21.3512 8.28818L21.3194 8.24686C19.5547 5.9542 16.5141 3.25 12 3.25ZM3.86922 9.1618C5.49864 7.04492 8.15036 4.75 12 4.75C15.8496 4.75 18.5014 7.04492 20.1308 9.1618C20.5694 9.73159 20.8263 10.0721 20.9952 10.4545C21.1532 10.812 21.25 11.2489 21.25 12C21.25 12.7511 21.1532 13.188 20.9952 13.5455C20.8263 13.9279 20.5694 14.2684 20.1308 14.8382C18.5014 16.9551 15.8496 19.25 12 19.25C8.15036 19.25 5.49864 16.9551 3.86922 14.8382C3.43064 14.2684 3.17374 13.9279 3.00476 13.5455C2.84684 13.188 2.75 12.7511 2.75 12C2.75 11.2489 2.84684 10.812 3.00476 10.4545C3.17374 10.0721 3.43063 9.73159 3.86922 9.1618Z" fill="white" />
                    </svg>

                    <span className="text-sm text-white">{views}</span>
                </div>
            </div>
        </div>
    );
}

