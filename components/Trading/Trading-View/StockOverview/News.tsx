"use client";

import React from "react";
import NewsCard from "@components/Bazar-News/UI/NewsCard";

const newsArticles = [
    {
        id: 1,
        category: "News Article",
        topic: "Technology",
        image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=200&h=200&fit=crop",
        title: "Curious about the potential stocks stars of 2024? Here's a look at five....",
    },
    {
        id: 2,
        category: "News Article",
        topic: "Technology",
        image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=200&h=200&fit=crop",
        title: "Curious about the potential stocks stars of 2024? Here's a look at five....",
    },
    {
        id: 3,
        category: "News Article",
        topic: "Technology",
        image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=200&h=200&fit=crop",
        title: "Curious about the potential stocks stars of 2024? Here's a look at five....",
    },
];

const topicCards = [
    {
        id: 1,
        name: "AltcoinAnalysis",
        posts: "1K Posts",
        image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=200&h=200&fit=crop",
        title: "Curious about the potential stocks stars of 2024? Here's a look at five....",
    },
    {
        id: 2,
        name: "BlockchainTech",
        posts: "100K Posts",
        image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=200&h=200&fit=crop",
        title: "Curious about the potential stocks stars of 2024? Here's a look at five....",
    },
    {
        id: 3,
        name: "DeFiExplained",
        posts: "18K Posts",
        image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=200&h=200&fit=crop",
        title: "Curious about the potential stocks stars of 2024? Here's a look at five....",
    },
];

export default function News() {
    return (
        <div className="w-full h-full bg-white border border-gray-200 rounded-lg p-4">
            {/* Header */}
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">News</h2>

            {/* News Articles Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                {newsArticles.map((article) => (
                    <NewsCard
                        key={article.id}
                        title={article.category}
                        subtitle={article.topic}
                        image={article.image}
                        imageAlt={article.title}
                        content={article.title}
                        variant="article"
                    />
                ))}
            </div>

            {/* Topic Cards Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {topicCards.map((topic) => (
                    <NewsCard
                        key={topic.id}
                        title={topic.name}
                        subtitle={topic.posts}
                        image={topic.image}
                        imageAlt={topic.title}
                        content={topic.title}
                        variant="topic"
                    />
                ))}
            </div>
        </div>
    );
}