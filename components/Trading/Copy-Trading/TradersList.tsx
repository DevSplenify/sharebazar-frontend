"use client";

import React, { useState } from "react";
import TraderCard from "./TraderCard";
import SearchIcon from "./SearchIcon";
import FilterIcon from "./FilterIcon";
import FiltersModal from "./FiltersModal";
import { tradersData } from "./tradersData";

interface TradersListProps {
  selectedTraderId?: number;
  onSelectTrader?: (traderId: number) => void;
}

export default function TradersList({ selectedTraderId = 1, onSelectTrader }: TradersListProps) {
  const [activeTab, setActiveTab] = useState<"Public" | "Private">("Public");
  const [searchQuery, setSearchQuery] = useState("");
  const [isFiltersModalOpen, setIsFiltersModalOpen] = useState(false);

  const filteredTraders = tradersData.filter((trader) =>
    trader.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full= h-full bg-white border border-gray-200 rounded-lg flex flex-col">
      {/* Header */}
      <div className="px-4 pt-2 ">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Traders</h3>

        {/* Tabs */}
        <div className="flex gap-4">
          <button
            onClick={() => setActiveTab("Public")}
            className={`text-sm font-medium pb-2 border-b-2 transition-colors ${
              activeTab === "Public"
                ? "text-primary border-primary"
                : "text-gray-500 border-transparent hover:text-gray-700"
            }`}
          >
            Public
          </button>
          <button
            onClick={() => setActiveTab("Private")}
            className={`text-sm font-medium pb-2 border-b-2 transition-colors ${
              activeTab === "Private"
                ? "text-primary border-primary"
                : "text-gray-500 border-transparent hover:text-gray-700"
            }`}
          >
            Private
          </button>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="px-4 py-2 ">
        <div className="flex items-center gap-2 mb-2 mt-2">
          <div className="flex-1 flex items-center bg-white border border-[#dadce0] rounded-full px-4">
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 outline-none py-2 text-sm bg-transparent text-[#80868B] placeholder:text-black"
            />
            <div className="self-stretch w-px bg-gray-200 mx-3" />
            <SearchIcon />
          </div>
          <button
            onClick={() => setIsFiltersModalOpen(true)}
            className="cursor-pointer"
          >
            <FilterIcon />
          </button>
        </div>
      </div>

      {/* Traders List */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 custom-scrollbar">
        {filteredTraders.map((trader) => (
          <TraderCard
            key={trader.id}
            trader={trader}
            isSelected={trader.id === selectedTraderId}
            onClick={() => onSelectTrader?.(trader.id)}
          />
        ))}
      </div>

      {/* Filters Modal */}
      <FiltersModal
        isOpen={isFiltersModalOpen}
        onClose={() => setIsFiltersModalOpen(false)}
      />
    </div>
  );
}

