"use client";

import React from "react";
import RelatedTopics from "./RelatedTopics";
import InnovateTechSection from "./InnovateTechSection";

/**
 * RelatedTopicsColumn component - Displays the right column with related topics
 * This component can be reused across different pages that need to show related topics
 */
export default function RelatedTopicsColumn() {
  return (
    <div className="lg:col-span-4 flex flex-col">
      {/* Related Topics Heading - Right Column */}
      <div className="py-4 flex items-center h-[52px] shrink-0">
        <h3 className="text-lg sm:text-xl font-bold text-gray-900">Related Topics</h3>
      </div>

      {/* Related Topics Cards */}
      <div className="w-full space-y-4">
        <RelatedTopics />
        <InnovateTechSection />
      </div>
    </div>
  );
}

