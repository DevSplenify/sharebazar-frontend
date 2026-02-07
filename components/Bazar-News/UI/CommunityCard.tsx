"use client";

import React from "react";
import Image from "next/image";

export interface CommunityCardProps {
    /** Community name */
    name: string;
    /** Number of followers */
    followers: string;
    /** Image URL for the community */
    image: string;
    /** Alt text for the image */
    imageAlt?: string;
    /** Callback when Join button is clicked */
    onJoin?: () => void;
    /** Additional className for the card container */
    className?: string;
}

/**
 * CommunityCard component for displaying community cards in Explore News tab
 */
export default function CommunityCard({
    name,
    followers,
    image,
    imageAlt,
    onJoin,
    className = "",
}: CommunityCardProps) {
    return (
        <div className={`bg-white border border-gray-200 rounded-lg p-4 flex flex-col items-center ${className}`}>
            {/* Circular Image */}
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden mb-4">
                <Image
                    src={image}
                    alt={imageAlt || name}
                    fill
                    className="object-cover"
                />
            </div>

            {/* Content - Centered */}
            <div className="flex flex-col items-center flex-1 w-full">
                {/* Community Name */}
                <h3 className="text-sm font-bold text-[#010409] mb-1 text-center">{name}</h3>
                
                {/* Followers Count */}
                <p className="text-xs text-gray-500 mb-4 text-center">{followers}</p>

                {/* Join Button */}
                <button
                    onClick={onJoin}
                    className="mt-auto px-4 py-2 bg-[#e6f7f4] text-primary rounded-full text-sm font-medium hover:bg-primary/10 transition-colors cursor-pointer w-full"
                >
                    Join
                </button>
            </div>
        </div>
    );
}

