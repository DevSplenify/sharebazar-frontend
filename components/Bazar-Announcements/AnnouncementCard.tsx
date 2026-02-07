"use client";

import React from "react";

interface AnnouncementCardProps {
    companyName: string;
    date: string;
    time: string;
    category: string;
    categoryColor: string;
    title: string;
    content: string;
    highlightedText?: string[];
}

export default function AnnouncementCard({
    companyName,
    date,
    time,
    category,
    categoryColor,
    title,
    content,
    highlightedText = [],
}: AnnouncementCardProps) {
    // Split content and highlight specific parts
    const renderContent = () => {
        if (highlightedText.length === 0) {
            return content;
        }

        // Find all highlight positions in the original content
        const highlights: Array<{ start: number; end: number; text: string }> = [];
        highlightedText.forEach((highlight) => {
            let searchIndex = 0;
            while (true) {
                const index = content.indexOf(highlight, searchIndex);
                if (index === -1) break;
                highlights.push({
                    start: index,
                    end: index + highlight.length,
                    text: highlight,
                });
                searchIndex = index + 1;
            }
        });

        // Sort by position
        highlights.sort((a, b) => a.start - b.start);

        // Build parts array
        const parts: React.ReactNode[] = [];
        let lastIndex = 0;

        highlights.forEach((highlight, idx) => {
            // Add text before highlight
            if (highlight.start > lastIndex) {
                parts.push(content.substring(lastIndex, highlight.start));
            }
            // Add highlighted text
            parts.push(<strong key={`highlight-${idx}`}>{highlight.text}</strong>);
            lastIndex = highlight.end;
        });

        // Add remaining text
        if (lastIndex < content.length) {
            parts.push(content.substring(lastIndex));
        }

        return parts.length > 0 ? parts : content;
    };

    return (
        <div className="w-full bg-[#F8F9FA] border border-[#E8EAED] rounded-2xl p-6 ">
            {/* Header */}
            <div className="flex items-start justify-between mb-5">
                <div className="flex items-center gap-3">
                    {/* Company Icon - Bank of Punjab style */}
                    <div className="w-12 h-12 rounded-full overflow-hidden shrink-0">
                        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="24" cy="24" r="24" fill="#1B5E3B" />
                            <circle cx="24" cy="14" r="6" fill="#E8612C" />
                            <path d="M8 24C12 22 18 26 24 24C30 22 36 26 40 24" stroke="#E8612C" strokeWidth="2.5" strokeLinecap="round" />
                            <path d="M8 30C12 28 18 32 24 30C30 28 36 32 40 30" stroke="#E8612C" strokeWidth="2.5" strokeLinecap="round" />
                            <path d="M8 36C12 34 18 38 24 36C30 34 36 38 40 36" stroke="#E8612C" strokeWidth="2.5" strokeLinecap="round" />
                        </svg>
                    </div>
                    <div>
                        <h3 className="text-base font-semibold text-gray-900">{companyName}</h3>
                        <p className="text-sm text-gray-400">
                            {date} at {time}
                        </p>
                    </div>
                </div>
                {/* Category Badge */}
                <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium border border-gray-200 bg-white text-gray-700`}>
                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                    {category}
                </span>
            </div>

            {/* Content */}
            <div className="mb-6">
                <h4 className="text-base font-semibold text-gray-900 mb-2">{title}</h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                    {renderContent()}
                </p>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3">
                <button className="flex items-center gap-2 px-5 py-2.5 border border-[#BDC1C6] rounded-full text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors bg-[#F8F9FA]">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M7.11088 15.5174C6.73588 15.5174 6.47338 15.3899 6.31588 15.2699C6.01588 15.0524 5.55088 14.4899 5.84338 13.2299L6.27086 11.3849C6.30836 11.2274 6.22587 10.9424 6.11337 10.8224L4.62087 9.32993C3.83337 8.54243 3.90087 7.85992 4.00587 7.52242C4.11087 7.18492 4.45587 6.59242 5.55087 6.40492L7.46338 6.08992C7.60588 6.06742 7.83837 5.89493 7.89837 5.76743L8.95587 3.65242C9.46587 2.63242 10.1409 2.48242 10.5009 2.48242C10.8609 2.48242 11.5359 2.63242 12.0459 3.65242L13.1034 5.76743C13.1709 5.89493 13.3959 6.06742 13.5384 6.08992L15.4509 6.40492C16.5459 6.58492 16.8909 7.18492 16.9959 7.52242C17.1009 7.85992 17.1684 8.54243 16.3809 9.32993L14.8884 10.8224C14.7759 10.9349 14.6934 11.2274 14.7309 11.3849L15.1584 13.2299C15.4509 14.4974 14.9859 15.0524 14.6859 15.2699C14.3859 15.4874 13.7184 15.7649 12.5934 15.0974L10.8009 14.0324C10.6509 13.9424 10.3359 13.9424 10.1859 14.0324L8.39337 15.0974C7.87587 15.4124 7.44088 15.5174 7.11088 15.5174ZM10.5009 3.60742C10.3809 3.60742 10.1634 3.74992 9.96087 4.15492L8.90337 6.26992C8.67837 6.72742 8.14587 7.11743 7.64337 7.19993L5.73088 7.51493C5.30338 7.58993 5.10838 7.74743 5.07088 7.86743C5.03338 7.98743 5.10087 8.22743 5.40837 8.53493L6.90088 10.0274C7.28338 10.4099 7.48588 11.1074 7.36588 11.6324L6.93837 13.4774C6.81087 14.0099 6.89336 14.2949 6.97586 14.3624C7.05836 14.4224 7.35837 14.4149 7.82337 14.1299L9.62336 13.0649C10.1259 12.7649 10.8834 12.7649 11.3784 13.0649L13.1709 14.1299C13.6434 14.4074 13.9434 14.4224 14.0259 14.3624C14.1084 14.3024 14.1909 14.0174 14.0634 13.4774L13.6359 11.6324C13.5159 11.0999 13.7109 10.4099 14.1009 10.0274L15.5934 8.53493C15.9009 8.22743 15.9684 7.97993 15.9309 7.86743C15.8934 7.75493 15.6984 7.58993 15.2709 7.51493L13.3584 7.19993C12.8559 7.11743 12.3234 6.72742 12.0984 6.26992L11.0409 4.15492C10.8384 3.74992 10.6209 3.60742 10.5009 3.60742Z" fill="#292D32" />
                        <path d="M6 4.3125H1.5C1.1925 4.3125 0.9375 4.0575 0.9375 3.75C0.9375 3.4425 1.1925 3.1875 1.5 3.1875H6C6.3075 3.1875 6.5625 3.4425 6.5625 3.75C6.5625 4.0575 6.3075 4.3125 6 4.3125Z" fill="#292D32" />
                        <path d="M3.75 14.8125H1.5C1.1925 14.8125 0.9375 14.5575 0.9375 14.25C0.9375 13.9425 1.1925 13.6875 1.5 13.6875H3.75C4.0575 13.6875 4.3125 13.9425 4.3125 14.25C4.3125 14.5575 4.0575 14.8125 3.75 14.8125Z" fill="#292D32" />
                        <path d="M2.25 9.5625H1.5C1.1925 9.5625 0.9375 9.3075 0.9375 9C0.9375 8.6925 1.1925 8.4375 1.5 8.4375H2.25C2.5575 8.4375 2.8125 8.6925 2.8125 9C2.8125 9.3075 2.5575 9.5625 2.25 9.5625Z" fill="#292D32" />
                    </svg>

                    Summarize using AI
                </button>
                <button className="flex items-center gap-2 px-5 py-2.5 bg-[#069B7E] text-white border-[#BDC1C6] rounded-full text-sm font-medium hover:bg-[#6D28D9] transition-colors">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9 3V11.25M9 11.25L5.625 7.875M9 11.25L12.375 7.875" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M3 12.75V14.25C3 14.6478 3.15804 15.0294 3.43934 15.3107C3.72064 15.592 4.10218 15.75 4.5 15.75H13.5C13.8978 15.75 14.2794 15.592 14.5607 15.3107C14.842 15.0294 15 14.6478 15 14.25V12.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Download PDF
                </button>
            </div>
        </div>
    );
}