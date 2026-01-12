"use client";

import React, { useState } from "react";
import NewsCard from "@components/Bazar-News/UI/NewsCard";
import SearchInput from "@components/Bazar-News/UI/SearchInput";
import AnnouncementCard from "@components/Bazar-News/UI/AnnouncementCard";
import BazaarAIChatWrapper from "@components/Ai-Chat/BazaarAIChatWrapper";
import SearchAnnouncementsModal from "@components/Bazar-Announcements/SearchAnnouncementsModal";
import ExploreNews from "@components/Bazar-News/UI/ExploreNews";
import { CNERGYIcon, BOPIcon, PAELIcon } from "@components/Svgs/StockName/StockName";

// News Articles Data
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

// Topic Cards Data
const topicCards = [
    {
        id: 1,
        name: "AltcoinAnalysis",
        posts: "1K Posts",
        image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=200&h=200&fit=crop",
        title: "Analysis of Bitcoin, BNB, ADA, and LINK Trends and Their Impact on Altcoin...",
    },
    {
        id: 2,
        name: "BlockchainTech",
        posts: "100K Posts",
        image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=200&h=200&fit=crop",
        title: "#Blockchain forks allow networks to adapt and evolve in response to technological...",
    },
    {
        id: 3,
        name: "DeFiExplained",
        posts: "18K Posts",
        image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=200&h=200&fit=crop",
        title: "3 tokens to turn a Rs100 investment into Rs1500 in just 2 months: Shiba Inu (SHIB)...",
    },
];

// Announcements Data
const announcements = [
    {
        id: 1,
        companyName: "CNERGY",
        companyIcon: <CNERGYIcon />,
        tag: "High Volume",
        headline: "CNERGY's stock price has been on an upward trend recently, reflecting strong investor confidence.",
        description: "Snakes On An NFT Game features 22 action packed levels with increasing degrees of difficulty. Players take on the form of a snake and must pass each level...",
        views: "1M Views",
    },
    {
        id: 2,
        companyName: "BOP",
        companyIcon: <BOPIcon />,
        tag: "Low Price",
        headline: "BOP announces strategic partnership to expand market presence in emerging sectors.",
        description: "The company has entered into a new strategic partnership that will help expand its market presence across multiple emerging sectors and regions...",
        views: "850K Views",
    },
    {
        id: 3,
        companyName: "PAEL",
        companyIcon: <PAELIcon />,
        tag: "Loud and Clear",
        headline: "PAEL reports record quarterly earnings, exceeding analyst expectations significantly.",
        description: "The company has reported its highest quarterly earnings in history, significantly exceeding analyst expectations and demonstrating strong financial performance...",
        views: "2.5M Views",
    },
];

export default function BazarNewsHome() {
    const [activeTab, setActiveTab] = useState<"following" | "explore-news" | "bazaar-ai">("following");
    const [showSearchModal, setShowSearchModal] = useState(false);

    return (
        <div className="w-full h-full flex flex-col bg-white overflow-y-auto">
            {/* Bazaar News Section */}
            <div className="px-4 sm:px-6 py-4 shrink-0">
                {/* Title */}
                <h1 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">Bazaar News</h1>

                {/* Tabs and Search Input Row */}
                <div className={`flex items-center ${activeTab === "following" ? "justify-between" : ""} gap-4 mb-4`}>
                    {/* Tabs */}
                    <div className="flex items-center gap-6 relative">
                        {/* Following Tab */}
                        <button
                            onClick={() => setActiveTab("following")}
                            className="relative pb-2"
                        >
                            <span className={`text-sm font-medium transition-colors ${activeTab === "following" ? "text-primary" : "text-gray-500"
                                }`}>
                                Following
                            </span>
                            {activeTab === "following" && (
                                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary z-10" />
                            )}
                        </button>

                        {/* Explore News Tab */}
                        <button
                            onClick={() => setActiveTab("explore-news")}
                            className="relative pb-2"
                        >
                            <span className={`text-sm font-medium transition-colors ${activeTab === "explore-news" ? "text-primary" : "text-gray-500"
                                }`}>
                                Explore News
                            </span>
                            {activeTab === "explore-news" && (
                                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary z-10" />
                            )}
                        </button>

                        {/* Bazaar AI Chatbot Tab */}
                        <button
                            onClick={() => setActiveTab("bazaar-ai")}
                            className="relative pb-2 flex items-center gap-1.5"
                        >
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className={activeTab === "bazaar-ai" ? "text-primary" : "text-gray-500"}
                            >
                                <path
                                    d="M8 0.5L9.29611 4.77786L13.6085 4.77786L10.1562 7.19427L11.4523 11.4721L8 9.0557L4.54772 11.4721L5.84383 7.19427L2.39155 4.77786L6.70389 4.77786L8 0.5Z"
                                    stroke="currentColor"
                                    strokeWidth="1"
                                    fill="none"
                                />
                            </svg>
                            <span className={`text-sm font-medium transition-colors ${activeTab === "bazaar-ai" ? "text-primary" : "text-gray-500"
                                }`}>
                                Bazaar AI Chatbot
                            </span>
                            {activeTab === "bazaar-ai" && (
                                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary z-10" />
                            )}
                        </button>
                    </div>

                    {/* Search Input - Only show on Following tab */}
                    {activeTab === "following" && (
                        <div className="shrink-0">
                            <SearchInput
                                placeholder="Write prompt to search!"
                                onSearch={() => setShowSearchModal(true)}
                            />
                        </div>
                    )}
                </div>

                {/* Tab Content */}
                {activeTab === "bazaar-ai" ? (
                    <div className="flex-1 min-h-[600px]">
                        <BazaarAIChatWrapper hideSidebar={true} />
                    </div>
                ) : activeTab === "explore-news" ? (
                    <ExploreNews />
                ) : (
                    <>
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
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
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

                        {/* View More Button */}
                        <div className="flex justify-center mb-8">
                            <button className="px-3 py-1.5 border border-[#9AA0A6] text-[#010409] rounded-full text-sm font-medium hover:bg-gray-50 transition-colors flex items-center gap-2 bg-white">
                                <span>View More</span>
                                <svg width="11" height="7" viewBox="0 0 11 7" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M1.11133 0C1.17963 0 1.244 0.0339565 1.28418 0.0888672L5.08887 5.33301L8.89355 0.0888672C8.93368 0.0340344 8.99821 9.49279e-05 9.06641 0H10.0713C10.1581 9.62077e-05 10.2089 0.0990054 10.1572 0.169922L5.43457 6.68066C5.26449 6.91633 4.91362 6.91631 4.74219 6.68066L0.0195312 0.169922C-0.0307854 0.0990859 0.0198225 0.000324254 0.106445 0H1.11133Z" fill="#010409" />
                                </svg>
                            </button>
                        </div>
                    </>
                )}
            </div>

            {/* Important Announcements Section - Only show when on Following tab */}
            {activeTab === "following" && (
                <div className="px-4 sm:px-6 py-4 shrink-0 ">
                    {/* Section Header */}
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg sm:text-xl font-bold text-gray-900">Important Announcements</h2>
                        <button className="flex items-center gap-2 text-primary hover:opacity-80 transition-opacity">
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M2.44166 9.33359C2.50138 5.19973 5.89617 1.875 10.0651 1.875C12.8221 1.875 15.2385 3.32856 16.5772 5.50601C16.758 5.80006 16.6661 6.18499 16.3721 6.36576C16.078 6.54654 15.6931 6.45471 15.5123 6.16066C14.3933 4.34037 12.373 3.125 10.0651 3.125C6.5781 3.125 3.75244 5.89808 3.69185 9.33181L4.0255 9.00077C4.27053 8.75765 4.66626 8.75921 4.90938 9.00424C5.15249 9.24928 5.15094 9.645 4.9059 9.88812L3.50606 11.277C3.26239 11.5188 2.86933 11.5188 2.62566 11.277L1.22581 9.88812C0.980779 9.645 0.979224 9.24928 1.22234 9.00424C1.46546 8.75921 1.86118 8.75765 2.10622 9.00077L2.44166 9.33359ZM16.488 8.72215C16.7315 8.4815 17.1233 8.4815 17.3667 8.72215L18.7719 10.111C19.0174 10.3537 19.0198 10.7494 18.7771 10.9949C18.5345 11.2404 18.1387 11.2427 17.8932 11.0001L17.5516 10.6624C17.4938 14.8003 14.0841 18.125 9.90142 18.125C7.13584 18.125 4.71085 16.6725 3.36701 14.4949C3.18573 14.2012 3.27691 13.8161 3.57065 13.6348C3.8644 13.4535 4.24948 13.5447 4.43076 13.8384C5.55401 15.6586 7.58267 16.875 9.90142 16.875C13.4066 16.875 16.2428 14.0976 16.3015 10.6641L15.9616 11.0001C15.7161 11.2427 15.3203 11.2404 15.0777 10.9949C14.835 10.7494 14.8373 10.3537 15.0828 10.111L16.488 8.72215Z" fill="#8025EC" />
                            </svg>
                            Refresh
                        </button>
                    </div>

                    {/* Announcements Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {announcements.map((announcement) => (
                            <AnnouncementCard
                                key={announcement.id}
                                companyName={announcement.companyName}
                                companyIcon={announcement.companyIcon}
                                tag={announcement.tag}
                                headline={announcement.headline}
                                description={announcement.description}
                                views={announcement.views}
                            />
                        ))}
                    </div>
                </div>
            )}

            {/* Search Announcements Modal */}
            <SearchAnnouncementsModal
                isOpen={showSearchModal}
                onClose={() => setShowSearchModal(false)}
            />
        </div>
    );
}

