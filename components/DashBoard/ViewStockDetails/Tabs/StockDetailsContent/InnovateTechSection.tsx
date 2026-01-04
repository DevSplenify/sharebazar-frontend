"use client";

import React, { useState } from "react";
import Image from "next/image";

// Three Dots Menu Icon
const MoreIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7 12C7 13.1046 6.10457 14 5 14C3.89543 14 3 13.1046 3 12C3 10.8954 3.89543 10 5 10C6.10457 10 7 10.8954 7 12Z" fill="#010409"/>
    <path d="M14 12C14 13.1046 13.1046 14 12 14C10.8954 14 10 13.1046 10 12C10 10.8954 10.8954 10 12 10C13.1046 10 14 10.8954 14 12Z" fill="#010409"/>
    <path d="M21 12C21 13.1046 20.1046 14 19 14C17.8954 14 17 13.1046 17 12C17 10.8954 17.8954 10 19 10C20.1046 10 21 10.8954 21 12Z" fill="#010409"/>
    </svg>
    
);

interface InnovateTechCardProps {
    title: string;
    subtitle: string;
    imageSrc: string;
    description: string;
}

const InnovateTechCard = ({ title, subtitle, imageSrc, description }: InnovateTechCardProps) => {
    return (
        <div className="bg-white border border-gray-200 rounded-lg p-4 flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
                <div>
                    <h4 className="text-sm font-bold text-gray-900">{title}</h4>
                    <p className="text-xs text-gray-500">{subtitle}</p>
                </div>
                <button className="p-1 hover:bg-gray-100 rounded transition-colors cursor-pointer">
                    <MoreIcon />
                </button>
            </div>

            {/* Image and Description Container */}
            <div className="bg-gray-50 rounded-lg overflow-hidden p-3">
                {/* Image */}
                <div className="w-full h-32 relative rounded-lg overflow-hidden mb-3">
                    <Image
                        src={imageSrc}
                        alt={title}
                        fill
                        className="object-cover"
                    />
                </div>

                {/* Description */}
                <div >
                    <p className="text-xs text-gray-700 leading-relaxed">
                        {description}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default function InnovateTechSection() {
    const [visibleCount, setVisibleCount] = useState(2);
    const cardsPerLoad = 2;

    const allInnovateTechArticles = [
        {
            title: "InnovateTech",
            subtitle: "Article",
            imageSrc: "/bitcoin.png",
            description: "Let's delve into the latest trends in AI technology and explore how they are shaping the future of work in exciting ways.",
        },
        {
            title: "InnovateTech",
            subtitle: "Article",
            imageSrc: "/bitcoin.png",
            description: "Let's delve into the latest trends in AI technology and explore how they are shaping the future of work in exciting ways.",
        },
        {
            title: "InnovateTech",
            subtitle: "Article",
            imageSrc: "/bitcoin.png",
            description: "Let's delve into the latest trends in AI technology and explore how they are shaping the future of work in exciting ways.",
        },
        {
            title: "InnovateTech",
            subtitle: "Article",
            imageSrc: "/bitcoin.png",
            description: "Let's delve into the latest trends in AI technology and explore how they are shaping the future of work in exciting ways.",
        },
        {
            title: "InnovateTech",
            subtitle: "Article",
            imageSrc: "/bitcoin.png",
            description: "Let's delve into the latest trends in AI technology and explore how they are shaping the future of work in exciting ways.",
        },
        {
            title: "InnovateTech",
            subtitle: "Article",
            imageSrc: "/bitcoin.png",
            description: "Let's delve into the latest trends in AI technology and explore how they are shaping the future of work in exciting ways.",
        },
    ];

    const visibleArticles = allInnovateTechArticles.slice(0, visibleCount);
    const hasMore = visibleCount < allInnovateTechArticles.length;

    const handleViewMore = () => {
        setVisibleCount(prev => Math.min(prev + cardsPerLoad, allInnovateTechArticles.length));
    };

    return (
        <div className="w-full space-y-4">
            {visibleArticles.map((article, index) => (
                <InnovateTechCard
                    key={index}
                    title={article.title}
                    subtitle={article.subtitle}
                    imageSrc={article.imageSrc}
                    description={article.description}
                />
            ))}
            {hasMore && (
                <div className="flex justify-center">
                <button 
                    onClick={handleViewMore}
                    className="px-4  py-2.5 border border-gray-300 rounded-full text-sm font-medium text-gray-900 hover:bg-gray-50 transition-colors cursor-pointer"
                    >
                        View More
                    </button>
                </div>
            )}
        </div>
    );
}

