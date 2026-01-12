"use client";

import React from "react";
import Image from "next/image";

export default function ArticleDetails() {

  return (
    <div className="w-full flex flex-col">
      {/* Article Metadata */}
      <div className="mb-4">
        {/* Stock Breakout and 3-dot menu row */}
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm">
            <span className="font-bold text-[#010409]">Stock Breakout</span>
            <span className="font-normal text-gray-500"> @bossjimmyy</span>
          </p>
          <button className="p-1 hover:bg-gray-100 rounded transition-colors cursor-pointer">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7 12C7 13.1046 6.10457 14 5 14C3.89543 14 3 13.1046 3 12C3 10.8954 3.89543 10 5 10C6.10457 10 7 10.8954 7 12Z" fill="#010409"/>
              <path d="M14 12C14 13.1046 13.1046 14 12 14C10.8954 14 10 13.1046 10 12C10 10.8954 10.8954 10 12 10C13.1046 10 14 10.8954 14 12Z" fill="#010409"/>
              <path d="M21 12C21 13.1046 20.1046 14 19 14C17.8954 14 17 13.1046 17 12C17 10.8954 17.8954 10 19 10C20.1046 10 21 10.8954 21 12Z" fill="#010409"/>
            </svg>
          </button>
        </div>
        <h2 className="text-md sm:text-md font-base text-[#010409] leading-tight">
          Interview with OKX Wallet's Head: How to Seize the Opportunity in Inscriptions and Discuss the Future of the Bitcoin Ecosystem
        </h2>
      </div>

      {/* Main Article Image */}
      <div className="w-full mb-6 overflow-hidden">
        <div className="relative w-full h-[400px] sm:h-[500px] lg:h-[600px]">
          <Image
            src="/article-details.jpg"
            alt="Bitcoin Ecosystem"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>

      {/* Article Body */}
      <div className="w-full space-y-2">
        <h3 className="text-2xl font-bold text-[#010409]">Article about stocks title here</h3>
        <h4 className="text-md font-base text-[#010409]">Exploring the Stock Market: Strategies for Success</h4>
        
        <div className="space-y-4 text-[#010409] leading-relaxed">
          <p>
            Understanding the stock market is crucial for anyone looking to build wealth and secure their financial future. 
            The stock market offers numerous opportunities for investors, but it requires knowledge, strategy, and patience 
            to navigate successfully.
          </p>
          
          <p>
            Research and analysis are fundamental to making informed investment decisions. Before investing in any stock, 
            it's essential to thoroughly research the company, understand its business model, financial health, and growth 
            potential. This includes analyzing financial statements, market trends, and competitive positioning.
          </p>
          
          <p>
            Diversification is another key strategy that helps mitigate risk. By spreading investments across different 
            sectors, industries, and asset classes, investors can protect their portfolio from significant losses if one 
            particular investment underperforms.
          </p>
          
          <p>
            Staying informed about global economic trends, market news, and company-specific developments is crucial. 
            The stock market is influenced by various factors including economic indicators, geopolitical events, and 
            technological advancements.
          </p>
          
          <p>
            Successful investing requires a long-term perspective, discipline, and the ability to make calculated decisions 
            based on thorough analysis rather than emotional reactions to market fluctuations.
          </p>
        </div>
      </div>
    </div>
  );
}

