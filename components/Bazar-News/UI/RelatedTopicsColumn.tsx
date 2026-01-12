"use client";

import React from "react";
import RelatedTopics from "./RelatedTopics";
import InnovateTechSection from "@components/DashBoard/ViewStockDetails/Tabs/StockDetailsContent/InnovateTechSection";

/**
 * RelatedTopicsColumn component - Displays the right column with related topics
 * This component can be reused across different pages that need to show related topics
 */
export default function RelatedTopicsColumn() {
  return (
    <div className="w-full lg:w-auto flex flex-col">
      {/* Related Topics Heading - Right Column - Aligned with Stock Breakout row */}
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg sm:text-xl font-bold text-gray-900">Related Topics</h3>
        {/* Three dots menu icon */}
        <button className="p-1 hover:bg-gray-100 rounded transition-colors cursor-pointer">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7 12C7 13.1046 6.10457 14 5 14C3.89543 14 3 13.1046 3 12C3 10.8954 3.89543 10 5 10C6.10457 10 7 10.8954 7 12Z" fill="#010409"/>
            <path d="M14 12C14 13.1046 13.1046 14 12 14C10.8954 14 10 13.1046 10 12C10 10.8954 10.8954 10 12 10C13.1046 10 14 10.8954 14 12Z" fill="#010409"/>
            <path d="M21 12C21 13.1046 20.1046 14 19 14C17.8954 14 17 13.1046 17 12C17 10.8954 17.8954 10 19 10C20.1046 10 21 10.8954 21 12Z" fill="#010409"/>
          </svg>
        </button>
      </div>

      {/* Related Topics Cards */}
      <div className="w-full space-y-4">
        <RelatedTopics />
        <InnovateTechSection />
      </div>
    </div>
  );
}

