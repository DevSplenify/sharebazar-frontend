"use client";

import React from "react";

export default function Warning() {
  return (
    <div className="w-full bg-[#FFF9E6] border border-[#E8BA00] rounded-lg px-4 sm:px-6 py-2 flex items-center justify-between gap-4">
      {/* Message */}
      <p className="text-xs sm:text-sm text-[#E8BA00] font-medium flex-1">
        Stay updated with the latest stock market trends! Visit our website for real-time data, expert analysis, and personalized investment insights.
      </p>

      {/* Visit News Button */}
      <button className="px-4 py-2 bg-white border border-gray-300 rounded-full text-sm font-medium text-gray-900 hover:bg-gray-50 transition-colors cursor-pointer shrink-0">
        Visit News
      </button>
    </div>
  );
}

