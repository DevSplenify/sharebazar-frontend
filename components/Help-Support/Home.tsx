"use client";

import React, { useState } from "react";
import TopicCard from "./TopicCard";

// Search icon
const SearchIcon = () => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5.35742 0C6.78758 7.25504e-05 8.13391 0.557034 9.14453 1.56934C10.1552 2.58184 10.7139 3.92528 10.7139 5.35742C10.7138 6.55364 10.3249 7.69086 9.60547 8.62109L14.2432 13.2588C14.2567 13.2724 14.2671 13.2889 14.2744 13.3066C14.2817 13.3243 14.2861 13.3432 14.2861 13.3623C14.2861 13.3815 14.2818 13.4012 14.2744 13.4189C14.2671 13.4364 14.2565 13.4524 14.2432 13.4658L13.4639 14.2432C13.4504 14.2565 13.4345 14.2671 13.417 14.2744C13.3992 14.2818 13.3796 14.2861 13.3604 14.2861C13.3412 14.2861 13.3223 14.2817 13.3047 14.2744C13.2869 14.2671 13.2704 14.2568 13.2568 14.2432L8.62012 9.60742C7.68983 10.3252 6.55375 10.7138 5.35742 10.7139C3.92528 10.7139 2.58005 10.157 1.56934 9.14453C0.558819 8.13391 7.27828e-05 6.78758 0 5.35742C0 3.92528 0.556836 2.58005 1.56934 1.56934C2.58005 0.558622 3.92706 0 5.35742 0ZM5.35742 1.35742C4.28957 1.35742 3.28546 1.77296 2.52832 2.52832C1.77296 3.28368 1.35742 4.28957 1.35742 5.35742C1.35749 6.42508 1.77316 7.42849 2.52832 8.18555C3.28546 8.9409 4.28957 9.35742 5.35742 9.35742C6.42517 9.35735 7.42847 8.94084 8.18555 8.18555C8.94084 7.43026 9.35735 6.42518 9.35742 5.35742C9.35742 4.28957 8.9409 3.28546 8.18555 2.52832C7.43028 1.77138 6.42508 1.35749 5.35742 1.35742Z" fill="#010409"/>
  </svg>
);

// Topic data
const topics = [
  {
    id: 1,
    title: "How to use SHARE BAZAAR Marketplace?",
    date: "Nov 15, 2025 at 1:00 pm",
  },
  {
    id: 2,
    title: "Understanding market volatility",
    date: "Dec 10, 2025 at 2:30 pm",
  },
  {
    id: 3,
    title: "Creating a risk assessment matrix",
    date: "Jan 5, 2026 at 11:00 am",
  },
  {
    id: 4,
    title: "Implementing contingency plans",
    date: "Feb 20, 2026 at 3:15 pm",
  },
  {
    id: 5,
    title: "Monitoring risk indicators",
    date: "Mar 8, 2026 at 9:45 am",
  },
  {
    id: 6,
    title: "Evaluating risk management strategies",
    date: "Apr 25, 2026 at 4:00 pm",
  },
];

// Article content
const articleContent = {
  1: {
    title: "How to use SHARE BAZAAR Marketplace?",
    paragraphs: [
      "The Pakistan Stock Exchange (SHARE BAZAAR) stands as a vibrant hub for investors, offering a dynamic platform where traders can buy and sell securities. With a rich history spanning decades, the exchange has evolved into a sophisticated marketplace that provides numerous opportunities for both seasoned investors and newcomers to the financial world.",
      "Understanding market dynamics is crucial for navigating the SHARE BAZAAR effectively. Market movements are influenced by a myriad of factors, including economic indicators, political stability, and global trends. Investors must stay informed about these variables to make informed decisions and capitalize on market opportunities.",
      "Fundamental analysis serves as a cornerstone strategy for navigating the stock market. This approach involves evaluating a company's financial health, examining its revenue streams, profit margins, and growth potential. By conducting thorough research, investors can identify undervalued stocks and make strategic investment decisions that align with their financial goals.",
      "Technical analysis offers another valuable perspective for traders in the SHARE BAZAAR. This method focuses on historical price movements and trading volumes to forecast future trends. Chart patterns, moving averages, and various technical indicators help traders identify entry and exit points, enabling them to time their trades more effectively.",
    ],
    riskManagement: [
      "The Pakistan Stock Exchange (SHARE BAZAAR) stands as a vibrant hub for investors, offering a dynamic platform where traders can buy and sell securities. With a rich history spanning decades, the exchange has evolved into a sophisticated marketplace that provides numerous opportunities for both seasoned investors and newcomers to the financial world.",
      "Understanding market dynamics is crucial for navigating the SHARE BAZAAR effectively. Market movements are influenced by a myriad of factors, including economic indicators, political stability, and global trends. Investors must stay informed about these variables to make informed decisions and capitalize on market opportunities.",
    ],
  },
  2: {
    title: "Understanding market volatility",
    paragraphs: [
      "Market volatility refers to the degree of variation in trading prices over time. Understanding volatility is essential for investors as it helps them assess the risk associated with their investments.",
      "Volatility can be measured using various statistical methods, including standard deviation and beta coefficients. These metrics provide insights into how much a stock's price is likely to fluctuate relative to the overall market.",
    ],
    riskManagement: [],
  },
  3: {
    title: "Creating a risk assessment matrix",
    paragraphs: [
      "A risk assessment matrix is a tool used to evaluate and prioritize risks based on their likelihood and potential impact. This systematic approach helps organizations make informed decisions about risk management strategies.",
      "The matrix typically uses a grid format where risks are plotted based on their probability and severity, allowing stakeholders to focus on high-priority risks that require immediate attention.",
    ],
    riskManagement: [],
  },
  4: {
    title: "Implementing contingency plans",
    paragraphs: [
      "Contingency plans are proactive strategies designed to address potential disruptions or unexpected events. These plans outline specific actions to be taken when certain scenarios occur, ensuring business continuity and minimizing negative impacts.",
      "Effective contingency planning involves identifying potential risks, developing response strategies, and regularly reviewing and updating plans to reflect changing circumstances.",
    ],
    riskManagement: [],
  },
  5: {
    title: "Monitoring risk indicators",
    paragraphs: [
      "Risk indicators are metrics used to monitor and assess potential risks in real-time. These indicators provide early warning signals that help organizations take preventive measures before risks materialize into significant problems.",
      "Common risk indicators include financial ratios, operational metrics, and market trends that can signal potential issues requiring immediate attention.",
    ],
    riskManagement: [],
  },
  6: {
    title: "Evaluating risk management strategies",
    paragraphs: [
      "Evaluating risk management strategies involves assessing the effectiveness of current approaches and identifying areas for improvement. This process requires regular review of risk mitigation efforts and their outcomes.",
      "Key evaluation criteria include the success rate of risk prevention measures, cost-effectiveness of strategies, and alignment with organizational objectives and risk tolerance levels.",
    ],
    riskManagement: [],
  },
};

export default function HelpSupportHome() {
  const [selectedTopic, setSelectedTopic] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");

  const selectedArticle = articleContent[selectedTopic as keyof typeof articleContent];

  return (
    <div className="w-full flex flex-col bg-white">
      {/* Header */}
      <div className="px-4 pb-1 pt-4 shrink-0">
        <h1 className="text-lg font-bold text-gray-900">Help & Support</h1>
      </div>

      {/* Two Column Layout */}
      <div className="w-full flex">
        {/* Left Panel - Topics List */}
        <div className="w-1/2 px-4 py-4 flex flex-col bg-white">
          {/* Search Bar */}
        <div className="border-[#dadce0] border rounded-xl">
          <div className="px-3 py-4 shrink-0">
            <h2 className="text-lg text-gray-700 mb-4 font-bold">Topics</h2>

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

          {/* Topics List */}
          <div className="px-4 py-2">
            <div className="space-y-3">
              {topics.map((topic) => (
                <TopicCard
                  key={topic.id}
                  id={topic.id}
                  title={topic.title}
                  date={topic.date}
                  isSelected={selectedTopic === topic.id}
                  onClick={() => setSelectedTopic(topic.id)}
                />
              ))}
            </div>
          </div>
        </div>
        </div>

        {/* Right Panel - Article Content */}
        <div className="w-1/2 flex flex-col bg-white">
        <div className="px-4 py-3">
          {/* Article Title */}

          {/* Article Content */}
          <div className="border border-[#dadce0] rounded-xl p-6 mb-8">

            <div className="space-y-4">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">{selectedArticle.title}</h1>

              {selectedArticle.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-sm text-gray-700 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Risk Management Section */}
          {selectedArticle.riskManagement.length > 0 && (
            <div className="border border-[#dadce0] rounded-xl p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Risk Management</h2>
              <div className="space-y-4">
                {selectedArticle.riskManagement.map((paragraph, index) => (
                  <p key={index} className="text-sm text-gray-700 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          )}
        </div>
        </div>
      </div>
    </div>
  );
}
