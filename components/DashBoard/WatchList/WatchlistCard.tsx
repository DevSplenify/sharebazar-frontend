"use client";

import React from "react";
import { WatchlistCardProps } from "./types";
import { WatchlistIcon, EditIcon, TrashIcon, ChevronRightIcon, ChevronDownRotatedIcon } from "./Icons";
import WatchlistTable from "./WatchlistTable";

export default function WatchlistCard({ watchlist, isExpanded, onToggleExpand, onEdit, onDelete }: WatchlistCardProps) {
    return (
        <div className="w-full bg-[#F8F9FA] border border-gray-200 rounded-lg overflow-hidden">
            {/* Card Header */}
            <div className="px-4 sm:px-6 py-4 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3 flex-1">
                    <WatchlistIcon />
                    <div className="flex flex-col">
                        <span className="text-md font-semibold text-[#010409]">{watchlist.name}</span>
                        <span className="text-sm text-[#727A90]">{watchlist.stockCount} Stocks</span>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        onClick={onEdit}
                        className="px-3 py-2 border border-gray-300 rounded-full text-xs font-medium text-gray-900 hover:bg-gray-50 transition-colors cursor-pointer flex items-center gap-2"
                    >
                        <span className="text-xs font-medium text-[#010409]">Edit Watchlist</span>
                    </button>
                    <button
                        onClick={onDelete}
                        className="flex items-center justify-center px-2 py-1.5 border border-[#9AA0A6] rounded-full hover:bg-gray-50 transition-colors cursor-pointer"
                    >
                        <TrashIcon />
                    </button>
                    <button
                        onClick={onToggleExpand}
                        className="flex items-center justify-center px-2 py-1.5 border border-[#9AA0A6] rounded-full hover:bg-gray-50 transition-colors cursor-pointer"
                    >
                        {isExpanded ? <ChevronDownRotatedIcon /> : <ChevronRightIcon />}
                    </button>
                </div>
            </div>

            {/* Card Content - Table */}
            {isExpanded && (
                <div className="px-4 pb-4">
                    <WatchlistTable stocks={watchlist.stocks} />
                </div>
            )}
        </div>
    );
}

