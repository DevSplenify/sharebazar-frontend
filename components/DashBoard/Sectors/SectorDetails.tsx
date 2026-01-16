"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

// Back Arrow Icon
const BackArrowIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9.56945 18.8191C9.37945 18.8191 9.18945 18.7491 9.03945 18.5991L2.96945 12.5291C2.67945 12.2391 2.67945 11.7591 2.96945 11.4691L9.03945 5.39914C9.32945 5.10914 9.80945 5.10914 10.0995 5.39914C10.3895 5.68914 10.3895 6.16914 10.0995 6.45914L4.55945 11.9991L10.0995 17.5391C10.3895 17.8291 10.3895 18.3091 10.0995 18.5991C9.95945 18.7491 9.75945 18.8191 9.56945 18.8191Z" fill="#010409"/>
    <path d="M20.4999 12.75H3.66992C3.25992 12.75 2.91992 12.41 2.91992 12C2.91992 11.59 3.25992 11.25 3.66992 11.25H20.4999C20.9099 11.25 21.2499 11.59 21.2499 12C21.2499 12.41 20.9099 12.75 20.4999 12.75Z" fill="#010409"/>
  </svg>
);

// Search Icon - matching NavBar
const SearchIcon = () => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5.35742 0C6.78758 7.25504e-05 8.13391 0.557034 9.14453 1.56934C10.1552 2.58184 10.7139 3.92528 10.7139 5.35742C10.7138 6.55364 10.3249 7.69086 9.60547 8.62109L14.2432 13.2588C14.2567 13.2724 14.2671 13.2889 14.2744 13.3066C14.2817 13.3243 14.2861 13.3432 14.2861 13.3623C14.2861 13.3815 14.2818 13.4012 14.2744 13.4189C14.2671 13.4364 14.2565 13.4524 14.2432 13.4658L13.4639 14.2432C13.4504 14.2565 13.4345 14.2671 13.417 14.2744C13.3992 14.2818 13.3796 14.2861 13.3604 14.2861C13.3412 14.2861 13.3223 14.2817 13.3047 14.2744C13.2869 14.2671 13.2704 14.2568 13.2568 14.2432L8.62012 9.60742C7.68983 10.3252 6.55375 10.7138 5.35742 10.7139C3.92528 10.7139 2.58005 10.157 1.56934 9.14453C0.558819 8.13391 7.27828e-05 6.78758 0 5.35742C0 3.92528 0.556836 2.58005 1.56934 1.56934C2.58005 0.558622 3.92706 0 5.35742 0ZM5.35742 1.35742C4.28957 1.35742 3.28546 1.77296 2.52832 2.52832C1.77296 3.28368 1.35742 4.28957 1.35742 5.35742C1.35749 6.42508 1.77316 7.42849 2.52832 8.18555C3.28546 8.9409 4.28957 9.35742 5.35742 9.35742C6.42517 9.35735 7.42847 8.94084 8.18555 8.18555C8.94084 7.43026 9.35735 6.42518 9.35742 5.35742C9.35742 4.28957 8.9409 3.28546 8.18555 2.52832C7.43028 1.77138 6.42508 1.35749 5.35742 1.35742Z" fill="#010409"/>
  </svg>
);

// Dropdown Arrow Icon
const DropdownArrowIcon = () => (
<svg width="8" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0.74984 0H9.12884C9.27715 3.16682e-05 9.42213 0.0440353 9.54543 0.126448C9.66874 0.208861 9.76485 0.325984 9.8216 0.463009C9.87835 0.600033 9.8932 0.750807 9.86428 0.896272C9.83535 1.04174 9.76395 1.17536 9.65909 1.28025L5.46959 5.46974C5.32894 5.61034 5.13821 5.68933 4.93934 5.68933C4.74047 5.68933 4.54974 5.61034 4.40909 5.46974L0.21959 1.28025C0.114733 1.17536 0.0433282 1.04174 0.0144026 0.896272C-0.0145231 0.750807 0.000329342 0.600033 0.0570819 0.463009C0.113834 0.325984 0.209939 0.208861 0.333246 0.126448C0.456554 0.0440353 0.601528 3.16682e-05 0.74984 0Z" fill="#8E95A6"/>
</svg>

);

interface SectorRow {
  id: string;
  name: string;
  marketCap: string;
  todaysChange: string;
  todaysChangeValue: number;
  weight: string;
  weightValue: number;
  constituents: string;
  pat: string;
  sales: string;
}

const sectorsData: SectorRow[] = [
  { id: "1", name: "Sector Name", marketCap: "6.39", todaysChange: "+0.902", todaysChangeValue: 0.902, weight: "-0.902", weightValue: -0.902, constituents: "42m", pat: "42m", sales: "1.36x" },
  { id: "2", name: "Sector Name", marketCap: "6.39", todaysChange: "+0.902", todaysChangeValue: 0.902, weight: "+0.902", weightValue: 0.902, constituents: "42m", pat: "42m", sales: "1.36x" },
  { id: "3", name: "Sector Name", marketCap: "6.39", todaysChange: "+0.902", todaysChangeValue: 0.902, weight: "+0.902", weightValue: 0.902, constituents: "42m", pat: "42m", sales: "1.36x" },
  { id: "4", name: "Sector Name", marketCap: "6.39", todaysChange: "+0.902", todaysChangeValue: 0.902, weight: "+0.902", weightValue: 0.902, constituents: "42m", pat: "42m", sales: "1.36x" },
  { id: "5", name: "Sector Name", marketCap: "6.39", todaysChange: "-0.902", todaysChangeValue: -0.902, weight: "-0.902", weightValue: -0.902, constituents: "42m", pat: "42m", sales: "1.36x" },
  { id: "6", name: "Sector Name", marketCap: "6.39", todaysChange: "-0.902", todaysChangeValue: -0.902, weight: "+0.902", weightValue: 0.902, constituents: "42m", pat: "42m", sales: "1.36x" },
  { id: "7", name: "Sector Name", marketCap: "6.39", todaysChange: "-0.902", todaysChangeValue: -0.902, weight: "-0.902", weightValue: -0.902, constituents: "42m", pat: "42m", sales: "1.36x" },
  { id: "8", name: "Sector Name", marketCap: "6.39", todaysChange: "-0.902", todaysChangeValue: -0.902, weight: "-0.902", weightValue: -0.902, constituents: "42m", pat: "42m", sales: "1.36x" },
  { id: "9", name: "Sector Name", marketCap: "6.39", todaysChange: "-0.902", todaysChangeValue: -0.902, weight: "-0.902", weightValue: -0.902, constituents: "42m", pat: "42m", sales: "1.36x" },
];

export default function SectorDetails() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sectorName = searchParams.get("name") || "Sector Name";
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSectors = sectorsData.filter((row) =>
    row.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full h-full flex flex-col px-6 py-4 overflow-y-auto">
      <div className="w-full flex flex-col">
        {/* Header Section with Back Arrow */}
        <div className="mb-6 shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.back()}
              className="p-1 hover:bg-gray-100 rounded transition-colors cursor-pointer"
            >
              <BackArrowIcon />
            </button>
            <h1 className="text-xl font-semibold text-[#010409]">Sector Details</h1>
          </div>
        </div>

        {/* White Card Container */}
        <div className="bg-white rounded-2xl border border-[#E5E7EB]">
          {/* Heading and Search Bar Row */}
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-[#010409] p-4">Constituents</h2>
            
            {/* Search Bar - matching NavBar style */}
            <div className="flex items-center bg-white border border-[#dadce0] rounded-full px-4">
              <input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="outline-none py-1 text-sm w-40 lg:w-56 bg-transparent text-[#80868B] placeholder:text-black"
              />
              <div className="self-stretch w-px bg-gray-200 mx-3" />
              <SearchIcon />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-t-2 border-[#E5E7EB]">
                  <th className=" text-left p-4">
                    <button className="flex items-center gap-3 text-sm font-semibold leading-5 tracking-[0.005em] text-gray-500" style={{ fontFamily: 'Manrope' }}>
                      Sectors
                      <DropdownArrowIcon />
                    </button>
                  </th>
                  <th className=" text-left p-4">
                    <span className="text-sm font-semibold leading-5 tracking-[0.005em] text-gray-500" style={{ fontFamily: 'Manrope' }}>Market Cap</span>
                  </th>
                  <th className=" text-left p-4">
                    <button className="flex items-center gap-3 text-sm font-semibold leading-5 tracking-[0.005em] text-gray-500" style={{ fontFamily: 'Manrope' }}>
                      Today&apos;s Change
                      <DropdownArrowIcon />
                    </button>
                  </th>
                  <th className=" text-left p-4">
                    <span className="text-sm font-semibold leading-5 tracking-[0.005em] text-gray-500" style={{ fontFamily: 'Manrope' }}>Weight %</span>
                  </th>
                  <th className=" text-left p-4">
                    <span className="text-sm font-semibold leading-5 tracking-[0.005em] text-gray-500" style={{ fontFamily: 'Manrope' }}>Constituents</span>
                  </th>
                        <th className=" text-left p-4">
                    <span className="text-sm font-semibold leading-5 tracking-[0.005em] text-gray-500" style={{ fontFamily: 'Manrope' }}>PAT ( 5 Years)</span>
                  </th>
                  <th className=" text-left p-4">
                    <span className="text-sm font-semibold leading-5 tracking-[0.005em] text-gray-500" style={{ fontFamily: 'Manrope' }}>Sales ( 5 Years )</span>
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {filteredSectors.map((row, index) => (
                  <tr
                    key={row.id}
                    className={`${
                      index !== filteredSectors.length - 1 ? "border-b border-gray-200" : ""
                    } ${
                      index % 2 === 0 ? "bg-white" : "bg-gray-50"
                    } hover:bg-gray-100 transition-colors`}
                  >
                    <td className="py-5 p-4">
                      <span className="text-sm text-[#010409]">{row.name}</span>
                    </td>
                    <td className="py-5 p-4">
                      <span className="text-sm text-[#010409]">{row.marketCap}</span>
                    </td>
                    <td className="py-5 p-4">
                      <span
                        className={`text-sm ${
                          row.todaysChangeValue >= 0 ? "text-[#34C759]" : "text-[#FF3B30]"
                        }`}
                      >
                        {row.todaysChangeValue >= 0 ? "+" : ""}{row.todaysChangeValue.toFixed(3)}
                      </span>
                    </td>
                    <td className="py-5 p-4">
                      <span
                        className={`text-sm ${
                          row.weightValue >= 0 ? "text-[#34C759]" : "text-[#FF3B30]"
                        }`}
                      >
                        {row.weightValue >= 0 ? "+" : ""}{row.weightValue.toFixed(3)}
                      </span>
                    </td>
                    <td className="py-5 p-4">
                      <span className="text-sm text-[#010409]">{row.constituents}</span>
                    </td>
                    <td className="py-5 p-4">
                      <span className="text-sm text-[#010409]">{row.pat}</span>
                    </td>
                    <td className="py-5 p-4">
                      <span className="text-sm text-[#010409]">{row.sales}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}