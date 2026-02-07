"use client";

import React, { useState } from "react";
import { SearchIcon, ChevronDownIcon, ChevronHeadIcon } from "../GainersAndDecliners/Icons";
import { EditIcon, TrashIcon } from "../WatchList/Icons";
import { CNERGYIcon, BOPIcon, HASCOLIcon, PRLIcon, PAELIcon } from "@components/Svgs/StockName/StockName";
import FiltersModal from "./FiltersModal";

interface ScreenerStock {
  stockName: string;
  close: string;
  sma1d20: string;
  sma1d50: string;
  bb: string;
  sma1d200: string;
  s1: string;
  pp: string;
  r1: string;
  volume: string;
}

interface ScreenerListProps {
  showFilterButtons?: boolean;
  title?: string;
}

// Calendar Icon
const CalendarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M5.33398 3.83398C5.06065 3.83398 4.83398 3.60732 4.83398 3.33398V1.33398C4.83398 1.06065 5.06065 0.833984 5.33398 0.833984C5.60732 0.833984 5.83398 1.06065 5.83398 1.33398V3.33398C5.83398 3.60732 5.60732 3.83398 5.33398 3.83398Z" fill="#010409"/>
  <path d="M10.666 3.83398C10.3927 3.83398 10.166 3.60732 10.166 3.33398V1.33398C10.166 1.06065 10.3927 0.833984 10.666 0.833984C10.9393 0.833984 11.166 1.06065 11.166 1.33398V3.33398C11.166 3.60732 10.9393 3.83398 10.666 3.83398Z" fill="#010409"/>
  <path d="M13.6673 6.56055H2.33398C2.06065 6.56055 1.83398 6.33388 1.83398 6.06055C1.83398 5.78721 2.06065 5.56055 2.33398 5.56055H13.6673C13.9407 5.56055 14.1673 5.78721 14.1673 6.06055C14.1673 6.33388 13.9407 6.56055 13.6673 6.56055Z" fill="#010409"/>
  <path d="M10.6667 15.1673H5.33333C2.9 15.1673 1.5 13.7673 1.5 11.334V5.66732C1.5 3.23398 2.9 1.83398 5.33333 1.83398H10.6667C13.1 1.83398 14.5 3.23398 14.5 5.66732V11.334C14.5 13.7673 13.1 15.1673 10.6667 15.1673ZM5.33333 2.83398C3.42667 2.83398 2.5 3.76065 2.5 5.66732V11.334C2.5 13.2407 3.42667 14.1673 5.33333 14.1673H10.6667C12.5733 14.1673 13.5 13.2407 13.5 11.334V5.66732C13.5 3.76065 12.5733 2.83398 10.6667 2.83398H5.33333Z" fill="#010409"/>
  <path d="M5.66667 9.66733C5.58 9.66733 5.49333 9.64733 5.41333 9.614C5.33333 9.58067 5.26001 9.53399 5.19334 9.47399C5.13334 9.40732 5.08666 9.334 5.05332 9.254C5.01999 9.174 5 9.08733 5 9.00066C5 8.82733 5.07334 8.654 5.19334 8.52733C5.26001 8.46733 5.33333 8.42065 5.41333 8.38732C5.53333 8.33398 5.66667 8.32065 5.80001 8.34732C5.84001 8.35398 5.88 8.36732 5.92 8.38732C5.96 8.40065 6 8.42067 6.04 8.44733C6.07333 8.474 6.10666 8.50066 6.13999 8.52733C6.16666 8.56066 6.19999 8.59399 6.21999 8.62733C6.24666 8.66733 6.26668 8.70732 6.28001 8.74732C6.30001 8.78732 6.31334 8.82732 6.32001 8.86732C6.32667 8.91398 6.33333 8.95399 6.33333 9.00066C6.33333 9.17399 6.25999 9.34732 6.13999 9.47399C6.01333 9.59399 5.84 9.66733 5.66667 9.66733Z" fill="#010409"/>
  <path d="M8.00065 9.66658C7.82732 9.66658 7.65399 9.59324 7.52732 9.47324C7.50066 9.43991 7.47399 9.40658 7.44733 9.37325C7.42066 9.33325 7.40064 9.29325 7.38731 9.25325C7.36731 9.21325 7.35398 9.17326 7.34731 9.13326C7.34064 9.08659 7.33398 9.04658 7.33398 8.99992C7.33398 8.91325 7.35398 8.82658 7.38731 8.74658C7.42064 8.66658 7.46732 8.59325 7.52732 8.52659C7.71399 8.33992 8.01399 8.27991 8.25399 8.38657C8.34065 8.41991 8.40731 8.46659 8.47398 8.52659C8.59398 8.65325 8.66732 8.82658 8.66732 8.99992C8.66732 9.04658 8.66066 9.08659 8.65399 9.13326C8.64733 9.17326 8.63399 9.21325 8.61399 9.25325C8.60066 9.29325 8.58064 9.33325 8.55398 9.37325C8.52731 9.40658 8.50065 9.43991 8.47398 9.47324C8.40731 9.53324 8.34065 9.57992 8.25399 9.61326C8.17399 9.64659 8.08732 9.66658 8.00065 9.66658Z" fill="#010409"/>
  <path d="M5.66667 12.0006C5.58 12.0006 5.49333 11.9806 5.41333 11.9472C5.33333 11.9139 5.26001 11.8672 5.19334 11.8072C5.13334 11.7406 5.08666 11.6739 5.05332 11.5872C5.01999 11.5072 5 11.4206 5 11.3339C5 11.1606 5.07334 10.9872 5.19334 10.8606C5.26001 10.8006 5.33333 10.7539 5.41333 10.7206C5.66 10.6139 5.95333 10.6739 6.13999 10.8606C6.16666 10.8939 6.19999 10.9272 6.21999 10.9606C6.24666 11.0006 6.26668 11.0406 6.28001 11.0806C6.30001 11.1206 6.31334 11.1606 6.32001 11.2072C6.32667 11.2472 6.33333 11.2939 6.33333 11.3339C6.33333 11.5072 6.25999 11.6806 6.13999 11.8072C6.01333 11.9272 5.84 12.0006 5.66667 12.0006Z" fill="#010409"/>
  </svg>
  
);

// Export Icon
const ExportIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6 11.834C5.93333 11.834 5.87333 11.8207 5.80667 11.794C5.62 11.7207 5.5 11.534 5.5 11.334V7.33398C5.5 7.06065 5.72667 6.83398 6 6.83398C6.27333 6.83398 6.5 7.06065 6.5 7.33398V10.1273L6.98 9.64732C7.17333 9.45398 7.49333 9.45398 7.68667 9.64732C7.88 9.84065 7.88 10.1607 7.68667 10.354L6.35333 11.6873C6.26 11.7807 6.12667 11.834 6 11.834Z" fill="white"/>
<path d="M5.99964 11.8336C5.87297 11.8336 5.7463 11.787 5.6463 11.687L4.31297 10.3536C4.11964 10.1603 4.11964 9.84029 4.31297 9.64695C4.5063 9.45362 4.8263 9.45362 5.01964 9.64695L6.35297 10.9803C6.5463 11.1736 6.5463 11.4936 6.35297 11.687C6.25297 11.787 6.1263 11.8336 5.99964 11.8336Z" fill="white"/>
<path d="M10.0007 15.1673H6.00065C2.38065 15.1673 0.833984 13.6207 0.833984 10.0007V6.00065C0.833984 2.38065 2.38065 0.833984 6.00065 0.833984H9.33398C9.60732 0.833984 9.83398 1.06065 9.83398 1.33398C9.83398 1.60732 9.60732 1.83398 9.33398 1.83398H6.00065C2.92732 1.83398 1.83398 2.92732 1.83398 6.00065V10.0007C1.83398 13.074 2.92732 14.1673 6.00065 14.1673H10.0007C13.074 14.1673 14.1673 13.074 14.1673 10.0007V6.66732C14.1673 6.39398 14.394 6.16732 14.6673 6.16732C14.9407 6.16732 15.1673 6.39398 15.1673 6.66732V10.0007C15.1673 13.6207 13.6207 15.1673 10.0007 15.1673Z" fill="white"/>
<path d="M14.6673 7.16633H12.0007C9.72065 7.16633 8.83398 6.27967 8.83398 3.99967V1.333C8.83398 1.133 8.95398 0.946334 9.14065 0.873C9.32732 0.793 9.54065 0.839667 9.68732 0.979667L15.0207 6.313C15.1607 6.453 15.2073 6.673 15.1273 6.85967C15.0473 7.04633 14.8673 7.16633 14.6673 7.16633ZM9.83398 2.53967V3.99967C9.83398 5.71967 10.2807 6.16633 12.0007 6.16633H13.4607L9.83398 2.53967Z" fill="white"/>
</svg>

);

// Reorder Icon (three horizontal dots)
const ReorderIcon = () => (
  <svg width="7" height="11" viewBox="0 0 7 11" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2.66667 9.33333C2.66667 10.0667 2.06667 10.6667 1.33333 10.6667C0.6 10.6667 0 10.0667 0 9.33333C0 8.6 0.6 8 1.33333 8C2.06667 8 2.66667 8.6 2.66667 9.33333ZM1.33333 4C0.6 4 0 4.6 0 5.33333C0 6.06667 0.6 6.66667 1.33333 6.66667C2.06667 6.66667 2.66667 6.06667 2.66667 5.33333C2.66667 4.6 2.06667 4 1.33333 4ZM1.33333 0C0.6 0 0 0.6 0 1.33333C0 2.06667 0.6 2.66667 1.33333 2.66667C2.06667 2.66667 2.66667 2.06667 2.66667 1.33333C2.66667 0.6 2.06667 0 1.33333 0ZM5.33333 2.66667C6.06667 2.66667 6.66667 2.06667 6.66667 1.33333C6.66667 0.6 6.06667 0 5.33333 0C4.6 0 4 0.6 4 1.33333C4 2.06667 4.6 2.66667 5.33333 2.66667ZM5.33333 4C4.6 4 4 4.6 4 5.33333C4 6.06667 4.6 6.66667 5.33333 6.66667C6.06667 6.66667 6.66667 6.06667 6.66667 5.33333C6.66667 4.6 6.06667 4 5.33333 4ZM5.33333 8C4.6 8 4 8.6 4 9.33333C4 10.0667 4.6 10.6667 5.33333 10.6667C6.06667 10.6667 6.66667 10.0667 6.66667 9.33333C6.66667 8.6 6.06667 8 5.33333 8Z" fill="#9AA0A6" />
  </svg>

);

// Six Dot Reorder Icon (grid of 6 dots)
const SixDotIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7.33268 11.9993C7.33268 12.7327 6.73268 13.3327 5.99935 13.3327C5.26602 13.3327 4.66602 12.7327 4.66602 11.9993C4.66602 11.266 5.26602 10.666 5.99935 10.666C6.73268 10.666 7.33268 11.266 7.33268 11.9993ZM5.99935 6.66602C5.26602 6.66602 4.66602 7.26602 4.66602 7.99935C4.66602 8.73268 5.26602 9.33268 5.99935 9.33268C6.73268 9.33268 7.33268 8.73268 7.33268 7.99935C7.33268 7.26602 6.73268 6.66602 5.99935 6.66602ZM5.99935 2.66602C5.26602 2.66602 4.66602 3.26602 4.66602 3.99935C4.66602 4.73268 5.26602 5.33268 5.99935 5.33268C6.73268 5.33268 7.33268 4.73268 7.33268 3.99935C7.33268 3.26602 6.73268 2.66602 5.99935 2.66602ZM9.99935 5.33268C10.7327 5.33268 11.3327 4.73268 11.3327 3.99935C11.3327 3.26602 10.7327 2.66602 9.99935 2.66602C9.26602 2.66602 8.66602 3.26602 8.66602 3.99935C8.66602 4.73268 9.26602 5.33268 9.99935 5.33268ZM9.99935 6.66602C9.26602 6.66602 8.66602 7.26602 8.66602 7.99935C8.66602 8.73268 9.26602 9.33268 9.99935 9.33268C10.7327 9.33268 11.3327 8.73268 11.3327 7.99935C11.3327 7.26602 10.7327 6.66602 9.99935 6.66602ZM9.99935 10.666C9.26602 10.666 8.66602 11.266 8.66602 11.9993C8.66602 12.7327 9.26602 13.3327 9.99935 13.3327C10.7327 13.3327 11.3327 12.7327 11.3327 11.9993C11.3327 11.266 10.7327 10.666 9.99935 10.666Z" fill="#9AA0A6"/>
  </svg>
);

// Up Arrow Icon for Volume
const UpArrowIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 9L2 5H4.5V1H7.5V5H10L6 9Z" fill="#34C759"/>
  </svg>
);

// View Arrow Icon (diagonal up-right arrow)
const ViewArrowIcon = () => (
  <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path fill-rule="evenodd" clip-rule="evenodd" d="M2.8125 1.125C2.50184 1.125 2.25 0.87316 2.25 0.5625C2.25 0.25184 2.50184 0 2.8125 0H9.5625C9.87316 0 10.125 0.25184 10.125 0.5625V7.3125C10.125 7.62316 9.87316 7.875 9.5625 7.875C9.25184 7.875 9 7.62316 9 7.3125V1.92049L0.960248 9.96025C0.740578 10.1799 0.384422 10.1799 0.164752 9.96025C-0.0549175 9.74058 -0.0549175 9.38442 0.164752 9.16475L8.20451 1.125H2.8125Z" fill="#069B7E"/>
  </svg>
  
);

// Sample data
const screenerData: ScreenerStock[] = [
  { stockName: "CNERGY", close: "5.74", sma1d20: "6.38", sma1d50: "6.38", bb: "6.38", sma1d200: "6.38", s1: "4.90", pp: "6.38", r1: "4.90", volume: "1.36x" },
  { stockName: "BOP", close: "6.39", sma1d20: "6.38", sma1d50: "6.38", bb: "6.38", sma1d200: "6.38", s1: "4.90", pp: "6.38", r1: "4.90", volume: "1.36x" },
  { stockName: "HASCOL", close: "6.39", sma1d20: "6.38", sma1d50: "6.38", bb: "6.38", sma1d200: "6.38", s1: "4.90", pp: "6.38", r1: "4.90", volume: "1.36x" },
  { stockName: "PRL", close: "6.39", sma1d20: "6.38", sma1d50: "6.38", bb: "6.38", sma1d200: "6.38", s1: "4.90", pp: "6.38", r1: "4.90", volume: "1.36x" },
  { stockName: "PAEL", close: "6.39", sma1d20: "6.38", sma1d50: "6.38", bb: "6.38", sma1d200: "6.38", s1: "4.90", pp: "6.38", r1: "4.90", volume: "1.36x" },
  { stockName: "HASCOL", close: "6.39", sma1d20: "6.38", sma1d50: "6.38", bb: "6.38", sma1d200: "6.38", s1: "4.90", pp: "6.38", r1: "4.90", volume: "1.36x" },
  { stockName: "PRL", close: "6.39", sma1d20: "6.38", sma1d50: "6.38", bb: "6.38", sma1d200: "6.38", s1: "4.90", pp: "6.38", r1: "4.90", volume: "1.36x" },
  { stockName: "HASCOL", close: "6.39", sma1d20: "6.38", sma1d50: "6.38", bb: "6.38", sma1d200: "6.38", s1: "4.90", pp: "6.38", r1: "4.90", volume: "1.36x" },
];

// Helper function to get stock icon
const getStockIcon = (symbol: string) => {
  const iconMap: { [key: string]: React.ReactNode } = {
    CNERGY: <CNERGYIcon />,
    BOP: <BOPIcon />,
    HASCOL: <HASCOLIcon />,
    PRL: <PRLIcon />,
    PAEL: <PAELIcon />,
  };
  return iconMap[symbol] || null;
};

export default function ScreenerList({ showFilterButtons = false, title = "Screener List" }: ScreenerListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [screenerName, setScreenerName] = useState("Screener Name");
  const [isFiltersModalOpen, setIsFiltersModalOpen] = useState(false);
  const [selectedIndicators, setSelectedIndicators] = useState<string[]>([]);
  const [selectedStock, setSelectedStock] = useState("Stocks");
  const [selectedSector, setSelectedSector] = useState("Sector");
  const [selectedDate, setSelectedDate] = useState("Nov,12 2025");

  const filteredData = screenerData.filter((stock) =>
    stock.stockName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full rounded-lg border border-gray-200 bg-white overflow-hidden">
      {/* Header Section */}
      <div className="flex items-center justify-between gap-4 flex-wrap p-4 border-b border-gray-200">
        {/* Title */}
        <h2 className="text-lg sm:text-xl font-bold text-gray-900">{title}</h2>

        {/* Right Side Controls */}
        <div className="flex items-center gap-3 flex-wrap">
          {showFilterButtons ? (
            <>
              {/* Stocks Dropdown */}
              <button className="px-3 py-1.5 bg-[#f8f9fa] border border-gray-200 rounded-full text-sm text-[#010409] hover:bg-gray-100 transition-colors flex items-center gap-2 cursor-pointer">
                <span>{selectedStock}</span>
                <ChevronDownIcon />
              </button>

              {/* Sector Dropdown */}
              <button className="px-3 py-1.5 bg-[#f8f9fa] border border-gray-200 rounded-full text-sm text-[#010409] hover:bg-gray-100 transition-colors flex items-center gap-2 cursor-pointer">
                <span>{selectedSector}</span>
                <ChevronDownIcon />
              </button>

              {/* Date Picker */}
              <button className="px-3 py-1.5 bg-[#f8f9fa] border border-gray-200 rounded-full text-sm text-[#010409] hover:bg-gray-100 transition-colors flex items-center gap-2 cursor-pointer">
                <span>{selectedDate}</span>
                <CalendarIcon />
              </button>

              {/* Search Input */}
              <div className="flex items-center bg-white border border-[#dadce0] rounded-full px-4 min-w-[200px]">
                <input
                  type="text"
                  placeholder="Search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="outline-none py-1 text-sm w-full bg-transparent text-[#80868B] placeholder:text-black"
                />
                <div className="self-stretch w-px bg-gray-200 mx-3" />
                <SearchIcon />
              </div>

              {/* Export Button */}
              <button className="px-4 py-1.5 bg-primary text-white rounded-full text-sm font-medium hover:bg-primary/90 transition-colors flex items-center gap-2 cursor-pointer">
                <span>Export</span>
                <ExportIcon />
              </button>
            </>
          ) : (
            <>
              {/* Screener Name Dropdown */}
              <button className="flex items-center gap-2 pl-4 pr-2 py-2 bg-[#F8F9FA] border border-gray-200 rounded-full text-sm font-medium text-gray-900 hover:bg-gray-200 transition-colors">
                <span>{screenerName}</span>
                <svg width="20" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7.99904 11.2004C7.53237 11.2004 7.0657 11.0204 6.71237 10.6671L2.3657 6.32042C2.17237 6.12708 2.17237 5.80708 2.3657 5.61375C2.55904 5.42042 2.87904 5.42042 3.07237 5.61375L7.41904 9.96042C7.73904 10.2804 8.25904 10.2804 8.57904 9.96042L12.9257 5.61375C13.119 5.42042 13.439 5.42042 13.6324 5.61375C13.8257 5.80708 13.8257 6.12708 13.6324 6.32042L9.2857 10.6671C8.93237 11.0204 8.4657 11.2004 7.99904 11.2004Z" fill="#010409" />
                </svg>
              </button>

              {/* Edit Button */}
              <button className="cursor-pointer flex items-center justify-center rounded-full hover:bg-gray-200 transition-colors hover:text-gray-900">
                <svg width="48" height="36" viewBox="0 0 48 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="0.5" y="0.5" width="47" height="35" rx="17.5" fill="#F8F9FA" />
                  <rect x="0.5" y="0.5" width="47" height="35" rx="17.5" stroke="#E8EAED" />
                  <path d="M19.6933 23.0137C19.2867 23.0137 18.9067 22.8737 18.6333 22.6137C18.2867 22.287 18.12 21.7937 18.18 21.2604L18.4267 19.1004C18.4733 18.6937 18.72 18.1537 19.0067 17.8604L24.48 12.067C25.8467 10.6204 27.2733 10.5804 28.72 11.947C30.1667 13.3137 30.2067 14.7404 28.84 16.187L23.3667 21.9804C23.0867 22.2804 22.5667 22.5604 22.16 22.627L20.0133 22.9937C19.9 23.0004 19.8 23.0137 19.6933 23.0137ZM26.62 11.9404C26.1067 11.9404 25.66 12.2604 25.2067 12.7404L19.7333 18.5404C19.6 18.6804 19.4467 19.0137 19.42 19.207L19.1733 21.367C19.1467 21.587 19.2 21.767 19.32 21.8804C19.44 21.9937 19.62 22.0337 19.84 22.0004L21.9867 21.6337C22.18 21.6004 22.5 21.427 22.6333 21.287L28.1067 15.4937C28.9333 14.6137 29.2333 13.8004 28.0267 12.667C27.4933 12.1537 27.0333 11.9404 26.62 11.9404Z" fill="#010409" />
                  <path d="M27.5609 17.2992C27.5476 17.2992 27.5276 17.2992 27.5143 17.2992C25.4343 17.0926 23.7609 15.5126 23.4409 13.4459C23.4009 13.1726 23.5876 12.9192 23.8609 12.8726C24.1343 12.8326 24.3876 13.0192 24.4343 13.2926C24.6876 14.9059 25.9943 16.1459 27.6209 16.3059C27.8943 16.3326 28.0943 16.5792 28.0676 16.8526C28.0343 17.1059 27.8143 17.2992 27.5609 17.2992Z" fill="#010409" />
                  <path d="M30 25.166H18C17.7267 25.166 17.5 24.9393 17.5 24.666C17.5 24.3927 17.7267 24.166 18 24.166H30C30.2733 24.166 30.5 24.3927 30.5 24.666C30.5 24.9393 30.2733 25.166 30 25.166Z" fill="#010409" />
                </svg>
              </button>

              {/* Delete Button */}
              <button className=" flex items-center justify-cente rounded-full cursor-pointer hover:bg-red-100 transition-colors">
                <svg width="48" height="36" viewBox="0 0 48 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="0.5" y="0.5" width="47" height="35" rx="17.5" fill="#FFEBEA" />
                  <rect x="0.5" y="0.5" width="47" height="35" rx="17.5" stroke="#E8EAED" />
                  <path d="M30.0004 14.4863C29.9871 14.4863 29.9671 14.4863 29.9471 14.4863C26.4204 14.133 22.9004 13.9997 19.4138 14.353L18.0538 14.4863C17.7738 14.513 17.5271 14.313 17.5004 14.033C17.4738 13.753 17.6738 13.513 17.9471 13.4863L19.3071 13.353C22.8538 12.993 26.4471 13.133 30.0471 13.4863C30.3204 13.513 30.5204 13.7597 30.4938 14.033C30.4738 14.293 30.2538 14.4863 30.0004 14.4863Z" fill="#FF3B30" />
                  <path d="M21.6665 13.814C21.6398 13.814 21.6132 13.814 21.5798 13.8073C21.3132 13.7607 21.1265 13.5007 21.1732 13.234L21.3198 12.3607C21.4265 11.7207 21.5732 10.834 23.1265 10.834H24.8732C26.4332 10.834 26.5798 11.754 26.6798 12.3673L26.8265 13.234C26.8732 13.5073 26.6865 13.7673 26.4198 13.8073C26.1465 13.854 25.8865 13.6673 25.8465 13.4007L25.6998 12.534C25.6065 11.954 25.5865 11.8407 24.8798 11.8407H23.1332C22.4265 11.8407 22.4132 11.934 22.3132 12.5273L22.1598 13.394C22.1198 13.6407 21.9065 13.814 21.6665 13.814Z" fill="#FF3B30" />
                  <path d="M26.1396 25.1657H21.8596C19.5329 25.1657 19.4396 23.8791 19.3663 22.8391L18.9329 16.1257C18.9129 15.8524 19.1263 15.6124 19.3996 15.5924C19.6796 15.5791 19.9129 15.7857 19.9329 16.0591L20.3663 22.7724C20.4396 23.7857 20.4663 24.1657 21.8596 24.1657H26.1396C27.5396 24.1657 27.5663 23.7857 27.6329 22.7724L28.0663 16.0591C28.0863 15.7857 28.3263 15.5791 28.5996 15.5924C28.8729 15.6124 29.0863 15.8457 29.0663 16.1257L28.6329 22.8391C28.5596 23.8791 28.4663 25.1657 26.1396 25.1657Z" fill="#FF3B30" />
                  <path d="M25.1067 21.5H22.8867C22.6134 21.5 22.3867 21.2733 22.3867 21C22.3867 20.7267 22.6134 20.5 22.8867 20.5H25.1067C25.3801 20.5 25.6067 20.7267 25.6067 21C25.6067 21.2733 25.3801 21.5 25.1067 21.5Z" fill="#FF3B30" />
                  <path d="M25.6673 18.834H22.334C22.0607 18.834 21.834 18.6073 21.834 18.334C21.834 18.0607 22.0607 17.834 22.334 17.834H25.6673C25.9407 17.834 26.1673 18.0607 26.1673 18.334C26.1673 18.6073 25.9407 18.834 25.6673 18.834Z" fill="#FF3B30" />
                </svg>
              </button>

              {/* Filters Button */}
              <button 
                onClick={() => setIsFiltersModalOpen(true)}
                className="flex items-center rounded-lg text-sm font-medium cursor-pointer transition-colors"
              >
            <svg width="103" height="36" viewBox="0 0 103 36" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="0.5" y="0.5" width="102" height="35" rx="17.5" fill="#F8F9FA" />
              <rect x="0.5" y="0.5" width="102" height="35" rx="17.5" stroke="#E8EAED" />
              <path d="M17.12 24V12.48H23.736V13.656H18.296V17.656H22.776V18.824H18.296V24H17.12ZM25.3425 13.72V12.4H26.5185V13.72H25.3425ZM25.3425 24V15.36H26.5185V24H25.3425ZM29.0769 24V12.24H30.2529V24H29.0769ZM37.3553 24C36.8699 24.1013 36.3899 24.1413 35.9153 24.12C35.4459 24.0987 35.0246 23.9973 34.6513 23.816C34.2833 23.6347 34.0033 23.352 33.8113 22.968C33.6566 22.648 33.5713 22.3253 33.5553 22C33.5446 21.6693 33.5393 21.2933 33.5393 20.872V12.96H34.7073V20.824C34.7073 21.1867 34.7099 21.4907 34.7153 21.736C34.7259 21.976 34.7819 22.1893 34.8833 22.376C35.0753 22.7333 35.3793 22.9467 35.7953 23.016C36.2166 23.0853 36.7366 23.0693 37.3553 22.968V24ZM31.6913 16.368V15.36H37.3553V16.368H31.6913ZM42.401 24.24C41.5583 24.24 40.8277 24.0533 40.209 23.68C39.5957 23.3067 39.1183 22.7813 38.777 22.104C38.4357 21.4267 38.265 20.632 38.265 19.72C38.265 18.776 38.433 17.96 38.769 17.272C39.105 16.584 39.577 16.0533 40.185 15.68C40.7983 15.3067 41.521 15.12 42.353 15.12C43.2063 15.12 43.9343 15.3173 44.537 15.712C45.1397 16.1013 45.5957 16.6613 45.905 17.392C46.2143 18.1227 46.3557 18.9947 46.329 20.008H45.129V19.592C45.1077 18.472 44.865 17.6267 44.401 17.056C43.9423 16.4853 43.2703 16.2 42.385 16.2C41.457 16.2 40.745 16.5013 40.249 17.104C39.7583 17.7067 39.513 18.5653 39.513 19.68C39.513 20.768 39.7583 21.6133 40.249 22.216C40.745 22.8133 41.4463 23.112 42.353 23.112C42.9717 23.112 43.5103 22.9707 43.969 22.688C44.433 22.4 44.7983 21.9867 45.065 21.448L46.161 21.872C45.8197 22.624 45.3157 23.208 44.649 23.624C43.9877 24.0347 43.2383 24.24 42.401 24.24ZM39.097 20.008V19.024H45.697V20.008H39.097ZM48.1044 24V15.36H49.1604V17.44L48.9524 17.168C49.0484 16.912 49.1737 16.6773 49.3284 16.464C49.483 16.2453 49.651 16.0667 49.8324 15.928C50.0564 15.7307 50.3177 15.5813 50.6164 15.48C50.915 15.3733 51.2164 15.312 51.5204 15.296C51.8244 15.2747 52.1017 15.296 52.3524 15.36V16.464C52.0377 16.384 51.6937 16.3653 51.3204 16.408C50.947 16.4507 50.603 16.6 50.2884 16.856C50.0004 17.08 49.7844 17.3493 49.6404 17.664C49.4964 17.9733 49.4004 18.304 49.3524 18.656C49.3044 19.0027 49.2804 19.3467 49.2804 19.688V24H48.1044ZM56.7815 24.232C55.7682 24.232 54.9335 24.0133 54.2775 23.576C53.6268 23.1387 53.2268 22.5307 53.0775 21.752L54.2775 21.552C54.4055 22.0427 54.6962 22.4347 55.1495 22.728C55.6082 23.016 56.1735 23.16 56.8455 23.16C57.5015 23.16 58.0188 23.024 58.3975 22.752C58.7762 22.4747 58.9655 22.0987 58.9655 21.624C58.9655 21.3573 58.9042 21.1413 58.7815 20.976C58.6642 20.8053 58.4215 20.648 58.0535 20.504C57.6855 20.36 57.1362 20.1893 56.4055 19.992C55.6215 19.7787 55.0082 19.5653 54.5655 19.352C54.1228 19.1387 53.8082 18.8933 53.6215 18.616C53.4348 18.3333 53.3415 17.9893 53.3415 17.584C53.3415 17.0933 53.4802 16.664 53.7575 16.296C54.0348 15.9227 54.4188 15.6347 54.9095 15.432C55.4002 15.224 55.9708 15.12 56.6215 15.12C57.2722 15.12 57.8535 15.2267 58.3655 15.44C58.8828 15.648 59.2988 15.9413 59.6135 16.32C59.9282 16.6987 60.1148 17.1387 60.1735 17.64L58.9735 17.856C58.8935 17.3493 58.6402 16.9493 58.2135 16.656C57.7922 16.3573 57.2562 16.2027 56.6055 16.192C55.9922 16.176 55.4935 16.2933 55.1095 16.544C54.7255 16.7893 54.5335 17.1173 54.5335 17.528C54.5335 17.7573 54.6028 17.9547 54.7415 18.12C54.8802 18.28 55.1308 18.432 55.4935 18.576C55.8615 18.72 56.3842 18.8773 57.0615 19.048C57.8562 19.2507 58.4802 19.464 58.9335 19.688C59.3868 19.912 59.7095 20.176 59.9015 20.48C60.0935 20.784 60.1895 21.16 60.1895 21.608C60.1895 22.424 59.8855 23.0667 59.2775 23.536C58.6748 24 57.8428 24.232 56.7815 24.232Z" fill="#010409" />
              <path d="M83.666 25.1673C83.3927 25.1673 83.166 24.9407 83.166 24.6673V17.334C83.166 17.0607 83.3927 16.834 83.666 16.834C83.9393 16.834 84.166 17.0607 84.166 17.334V24.6673C84.166 24.9407 83.9393 25.1673 83.666 25.1673Z" fill="#010409" />
              <path d="M83.666 15.1673C83.3927 15.1673 83.166 14.9407 83.166 14.6673V11.334C83.166 11.0607 83.3927 10.834 83.666 10.834C83.9393 10.834 84.166 11.0607 84.166 11.334V14.6673C84.166 14.9407 83.9393 15.1673 83.666 15.1673Z" fill="#010409" />
              <path d="M79 25.1673C78.7267 25.1673 78.5 24.9407 78.5 24.6673V21.334C78.5 21.0607 78.7267 20.834 79 20.834C79.2733 20.834 79.5 21.0607 79.5 21.334V24.6673C79.5 24.9407 79.2733 25.1673 79 25.1673Z" fill="#010409" />
              <path d="M79 19.1673C78.7267 19.1673 78.5 18.9407 78.5 18.6673V11.334C78.5 11.0607 78.7267 10.834 79 10.834C79.2733 10.834 79.5 11.0607 79.5 11.334V18.6673C79.5 18.9407 79.2733 19.1673 79 19.1673Z" fill="#010409" />
              <path d="M74.334 25.1673C74.0607 25.1673 73.834 24.9407 73.834 24.6673V17.334C73.834 17.0607 74.0607 16.834 74.334 16.834C74.6073 16.834 74.834 17.0607 74.834 17.334V24.6673C74.834 24.9407 74.6073 25.1673 74.334 25.1673Z" fill="#010409" />
              <path d="M74.334 15.1673C74.0607 15.1673 73.834 14.9407 73.834 14.6673V11.334C73.834 11.0607 74.0607 10.834 74.334 10.834C74.6073 10.834 74.834 11.0607 74.834 11.334V14.6673C74.834 14.9407 74.6073 15.1673 74.334 15.1673Z" fill="#010409" />
              <path d="M75.6667 17.834H73C72.7267 17.834 72.5 17.6073 72.5 17.334C72.5 17.0607 72.7267 16.834 73 16.834H75.6667C75.94 16.834 76.1667 17.0607 76.1667 17.334C76.1667 17.6073 75.94 17.834 75.6667 17.834Z" fill="#010409" />
              <path d="M85.0007 17.834H82.334C82.0607 17.834 81.834 17.6073 81.834 17.334C81.834 17.0607 82.0607 16.834 82.334 16.834H85.0007C85.274 16.834 85.5007 17.0607 85.5007 17.334C85.5007 17.6073 85.274 17.834 85.0007 17.834Z" fill="#010409" />
              <path d="M80.3327 19.166H77.666C77.3927 19.166 77.166 18.9393 77.166 18.666C77.166 18.3927 77.3927 18.166 77.666 18.166H80.3327C80.606 18.166 80.8327 18.3927 80.8327 18.666C80.8327 18.9393 80.606 19.166 80.3327 19.166Z" fill="#010409" />
            </svg>
              </button>

              {/* Search Bar */}
              <div className="flex items-center bg-white border border-[#dadce0] rounded-full px-4">
                <input
                  type="text"
                  placeholder="Search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="outline-none py-1.5 text-sm w-56 lg:w-56 bg-transparent text-[#80868B] placeholder:text-black"
                />
                <div className="self-stretch w-px bg-gray-200 mx-3" />
                <SearchIcon />
              </div>
            </>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          {/* Table Header */}
          <thead>
            <tr className="border-b border-t-2 border-gray-200 bg-white">
              <th className="px-4 py-4 text-left">
                <div className="flex items-center gap-2">
                  <SixDotIcon />
                  <span className="text-xs font-semibold text-[#727A90] uppercase">Stocks</span>
                  <ChevronHeadIcon />
                </div>
              </th>
              <th className="px-4 py-5 text-left">
                <div className="flex items-center gap-2">
                  <SixDotIcon />
                  <span className="text-xs font-semibold text-[#727A90] uppercase">Close</span>
                </div>
              </th>
              <th className="px-4 py-5 text-left">
                <div className="flex items-center gap-2">
                  <SixDotIcon />
                  <span className="text-xs font-semibold text-[#727A90] uppercase">SMA (1d,20)</span>
                  <ChevronHeadIcon />
                </div>
              </th>
              <th className="px-4 py-5 text-left">
                <div className="flex items-center gap-2">
                  <SixDotIcon />
                  <span className="text-xs font-semibold text-[#727A90] uppercase">SMA (1d,50)</span>
                </div>
              </th>
              <th className="px-4 py-5 text-left">
                <div className="flex items-center gap-2">
                  <SixDotIcon />
                  <span className="text-xs font-semibold text-[#727A90] uppercase">BB, (Id,20,2,U)</span>
                </div>
              </th>
              <th className="px-4 py-5 text-left">
                <div className="flex items-center gap-2">
                  <SixDotIcon />
                  <span className="text-xs font-semibold text-[#727A90] uppercase">SMA (1d,200)</span>
                </div>
              </th>
              <th className="px-4 py-5 text-left">
                <div className="flex items-center gap-2">
                  <SixDotIcon />
                  <span className="text-xs font-semibold text-[#727A90] uppercase">S1</span>
                </div>
              </th>
              <th className="px-4 py-5 text-left">
                <div className="flex items-center gap-2">
                  <SixDotIcon />
                  <span className="text-xs font-semibold text-[#727A90] uppercase">PP</span>
                </div>
              </th>
              <th className="px-4 py-5 text-left">
                <div className="flex items-center gap-2">
                  <SixDotIcon />
                  <span className="text-xs font-semibold text-[#727A90] uppercase">R1</span>
                </div>
              </th>
              <th className="px-4 py-5 text-left">
                <div className="flex items-center gap-2">
                  <SixDotIcon />
                  <span className="text-xs font-semibold text-[#727A90] uppercase">Volume</span>
                </div>
              </th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="bg-white">
            {filteredData.map((stock, index) => (
              <tr
                key={index}
                className={`${
                  index !== filteredData.length - 1 ? "border-b border-gray-200" : ""
                } ${
                  index % 2 === 0 ? "bg-white" : "bg-gray-50"
                } hover:bg-gray-100 transition-colors`}
              >
                <td className="px-4 py-5 text-sm whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    {getStockIcon(stock.stockName)}
                    <span className="text-[#010409] font-medium">{stock.stockName}</span>
                  </div>
                </td>
                <td className="px-4 py-5 text-sm text-[#010409] whitespace-nowrap">{stock.close}</td>
                <td className="px-4 py-5 text-sm text-[#010409] whitespace-nowrap">{stock.sma1d20}</td>
                <td className="px-4 py-5 text-sm text-[#010409] whitespace-nowrap">{stock.sma1d50}</td>
                <td className="px-4 py-5 text-sm text-[#010409] whitespace-nowrap">{stock.bb}</td>
                <td className="px-4 py-5 text-sm text-[#010409] whitespace-nowrap">{stock.sma1d200}</td>
                <td className="px-4 py-5 text-sm text-[#010409] whitespace-nowrap">{stock.s1}</td>
                <td className="px-4 py-5 text-sm text-[#010409] whitespace-nowrap">{stock.pp}</td>
                <td className="px-4 py-5 text-sm text-[#010409] whitespace-nowrap">{stock.r1}</td>
                <td className="px-4 py-5 text-sm text-[#010409] whitespace-nowrap">{stock.volume}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Filters Modal */}
      <FiltersModal
        isOpen={isFiltersModalOpen}
        onClose={() => setIsFiltersModalOpen(false)}
        selectedIndicators={selectedIndicators}
        onApply={(indicators) => {
          setSelectedIndicators(indicators);
          setIsFiltersModalOpen(false);
        }}
      />
    </div>
  );
}

