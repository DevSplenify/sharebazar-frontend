"use client";

import React, { useRef, useEffect, useState } from "react";
import { ChevronDownIcon } from "../GainersAndDecliners/Icons";

interface PerformerItem {
  name: string;
  value: string;
  change: string;
  isPositive: boolean;
}

interface MarketPerformersProps {
  selectedPeriod: string;
  onPeriodChange: (period: string) => void;
}

export default function MarketPerformers({ selectedPeriod, onPeriodChange }: MarketPerformersProps) {
  const periods = ["1 Week", "2 Weeks", "4 Weeks", "3 Months", "6 Months", "1 Year"];
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const topAdvancers: PerformerItem[] = [
    { name: "Sector Name", value: "-", change: "+5%", isPositive: true },
    { name: "Healthcare", value: "-", change: "+5%", isPositive: true },
    { name: "Technology", value: "-", change: "+5%", isPositive: true },
    { name: "Finance", value: "-", change: "+5%", isPositive: true },
    { name: "Retail", value: "-", change: "+5%", isPositive: true },
    { name: "Education", value: "-", change: "+5%", isPositive: true },
  ];

  const topDecliners: PerformerItem[] = [
    { name: "Sector Name", value: "-", change: "-5%", isPositive: false },
    { name: "Healthcare", value: "-", change: "-5%", isPositive: false },
    { name: "Technology", value: "-", change: "-5%", isPositive: false },
    { name: "Finance", value: "-", change: "-5%", isPositive: false },
    { name: "Retail", value: "-", change: "-5%", isPositive: false },
    { name: "Education", value: "-", change: "-5%", isPositive: false },
  ];

  const PerformerColumn = ({ title, items }: { title: string; items: PerformerItem[] }) => (
    <div className="flex-1">
      <h4 className="font-semibold text-gray-900 mb-3">{title}</h4>
      <div className="space-y-2">
        {items.map((item, index) => (
          <div key={index} className="grid grid-cols-3 items-center py-1">
            <span className="text-sm text-gray-700">{item.name}</span>
            <span className="text-sm text-gray-400 text-center">{item.value}</span>
            <span
              className={`text-sm font-medium text-right ${item.isPositive ? "text-green-500" : "text-red-500"
                }`}
            >
              {item.change}
            </span>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className=" rounded-lg flex items-center justify-center">
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="36" height="36" rx="18" fill="#069B7E" />
              <path d="M15.4759 26.3327H20.4759C24.6426 26.3327 26.3092 24.666 26.3092 20.4993V15.4993C26.3092 11.3327 24.6426 9.66602 20.4759 9.66602H15.4759C11.3092 9.66602 9.64258 11.3327 9.64258 15.4993V20.4993C9.64258 24.666 11.3092 26.3327 15.4759 26.3327Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
              <path d="M9.64258 18.5841L14.6426 18.5674C15.2676 18.5674 15.9676 19.0424 16.2009 19.6257L17.1509 22.0257C17.3676 22.5674 17.7092 22.5674 17.9259 22.0257L19.8342 17.1841C20.0176 16.7174 20.3592 16.7007 20.5926 17.1424L21.4592 18.7841C21.7176 19.2757 22.3842 19.6757 22.9342 19.6757H26.3176" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>

          </div>
          <h3 className="font-semibold text-gray-900">Market Performers</h3>
        </div>

        {/* Period Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-2 px-3 py-1.5 border border-[#9AA0A6] rounded-full text-sm font-medium text-gray-900 hover:bg-gray-50 transition-colors cursor-pointer"
          >
            <span>{selectedPeriod}</span>
            <ChevronDownIcon />
          </button>

          {isDropdownOpen && (
            <div className="absolute z-10 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg overflow-hidden min-w-[120px]">
              {periods.map((period) => (
                <button
                  key={period}
                  type="button"
                  onClick={() => {
                    onPeriodChange(period);
                    setIsDropdownOpen(false);
                  }}
                  className={`w-full flex items-center px-3 py-2 text-left text-sm hover:bg-gray-50 transition-colors cursor-pointer ${
                    selectedPeriod === period ? "bg-gray-50 font-medium" : "text-gray-900"
                  }`}
                >
                  {period}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="flex gap-6">
        <PerformerColumn title="Top Advancers" items={topAdvancers} />
        <PerformerColumn title="Top Decliners" items={topDecliners} />
      </div>
    </div>
  );
}