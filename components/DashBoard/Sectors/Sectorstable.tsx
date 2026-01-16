"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { SearchIcon, ChevronHeadIcon } from "../GainersAndDecliners/Icons";

type TabType = "Overview" | "Financials" | "Valuations" | "Performance" | "Dividends";
type SortField = "sectors" | "marketCap" | "todaysChange" | "weight" | "constituents" | "pat" | "sales" | "salesGrowth" | "epsGrowth" | "salesTTM" | "totalAssets" | "totalLiabilities" | "peRatio" | "psRatio" | "shares" | "freeFloat" | "naShare" | "bvPKR" | "week52High" | "week52Low" | "week1Percent" | "month1Percent" | "month3Percent" | "month6Percent" | "year1Percent";
type SortOrder = "asc" | "desc";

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
  // Financials fields
  salesGrowth: string;
  salesGrowthValue: number;
  epsGrowth: string;
  epsGrowthValue: number;
  salesTTM: string;
  pat5Years: string;
  totalAssets: string;
  totalLiabilities: string;
  // Valuations fields
  peRatio: string;
  psRatio: string;
  shares: string;
  freeFloat: string;
  naShare: string;
  bvPKR: string;
  // Performance fields
  week52High: string;
  week52Low: string;
  week1Percent: string;
  week1PercentValue: number;
  month1Percent: string;
  month1PercentValue: number;
  month3Percent: string;
  month3PercentValue: number;
  month6Percent: string;
  month6PercentValue: number;
  year1Percent: string;
  year1PercentValue: number;
}

export default function SectorsTable() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabType>("Overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortField, setSortField] = useState<SortField>("sectors");
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");

  const tabs: TabType[] = ["Overview", "Financials", "Valuations", "Performance", "Dividends"];

  const sectorData: SectorRow[] = [
    { 
      id: "1", 
      name: "Sector Name", 
      marketCap: "90,515.94", 
      todaysChange: "+0.902", 
      todaysChangeValue: 0.902, 
      weight: "-0.902", 
      weightValue: -0.902, 
      constituents: "42m", 
      pat: "42m", 
      sales: "1.36x",
      salesGrowth: "+0.902",
      salesGrowthValue: 0.902,
      epsGrowth: "+0.902",
      epsGrowthValue: 0.902,
      salesTTM: "90,515.94",
      pat5Years: "42m",
      totalAssets: "90,515.94",
      totalLiabilities: "90,515.94",
      peRatio: "41.28",
      psRatio: "2769.28",
      shares: "272,482,20",
      freeFloat: "272,482,20",
      naShare: "42m",
      bvPKR: "0.08",
      week52High: "90,515.94",
      week52Low: "41.28",
      week1Percent: "+5%",
      week1PercentValue: 5,
      month1Percent: "-5%",
      month1PercentValue: -5,
      month3Percent: "+5%",
      month3PercentValue: 5,
      month6Percent: "-5%",
      month6PercentValue: -5,
      year1Percent: "+5%",
      year1PercentValue: 5
    },
    { 
      id: "2", 
      name: "Sector Name", 
      marketCap: "90,515.94", 
      todaysChange: "+0.902", 
      todaysChangeValue: 0.902, 
      weight: "+0.902", 
      weightValue: 0.902, 
      constituents: "42m", 
      pat: "42m", 
      sales: "1.36x",
      salesGrowth: "-0.902",
      salesGrowthValue: -0.902,
      epsGrowth: "+0.902",
      epsGrowthValue: 0.902,
      salesTTM: "90,515.94",
      pat5Years: "42m",
      totalAssets: "90,515.94",
      totalLiabilities: "90,515.94",
      peRatio: "41.28",
      psRatio: "2769.28",
      shares: "272,482,20",
      freeFloat: "272,482,20",
      naShare: "42m",
      bvPKR: "0.08",
      week52High: "90,515.94",
      week52Low: "41.28",
      week1Percent: "+5%",
      week1PercentValue: 5,
      month1Percent: "-5%",
      month1PercentValue: -5,
      month3Percent: "+5%",
      month3PercentValue: 5,
      month6Percent: "-5%",
      month6PercentValue: -5,
      year1Percent: "-5%",
      year1PercentValue: -5
    },
    { 
      id: "3", 
      name: "Sector Name", 
      marketCap: "90,515.94", 
      todaysChange: "+0.902", 
      todaysChangeValue: 0.902, 
      weight: "+0.902", 
      weightValue: 0.902, 
      constituents: "42m", 
      pat: "42m", 
      sales: "",
      salesGrowth: "+0.902",
      salesGrowthValue: 0.902,
      epsGrowth: "-0.902",
      epsGrowthValue: -0.902,
      salesTTM: "90,515.94",
      pat5Years: "42m",
      totalAssets: "90,515.94",
      totalLiabilities: "90,515.94",
      peRatio: "41.28",
      psRatio: "2769.28",
      shares: "272,482,20",
      freeFloat: "272,482,20",
      naShare: "42m",
      bvPKR: "0.08",
      week52High: "90,515.94",
      week52Low: "41.28",
      week1Percent: "+5%",
      week1PercentValue: 5,
      month1Percent: "-5%",
      month1PercentValue: -5,
      month3Percent: "+5%",
      month3PercentValue: 5,
      month6Percent: "-5%",
      month6PercentValue: -5,
      year1Percent: "+5%",
      year1PercentValue: 5
    },
    { 
      id: "4", 
      name: "Sector Name", 
      marketCap: "90,515.94", 
      todaysChange: "+0.902", 
      todaysChangeValue: 0.902, 
      weight: "+0.902", 
      weightValue: 0.902, 
      constituents: "42m", 
      pat: "42m", 
      sales: "1.36x",
      salesGrowth: "+0.902",
      salesGrowthValue: 0.902,
      epsGrowth: "+0.902",
      epsGrowthValue: 0.902,
      salesTTM: "90,515.94",
      pat5Years: "42m",
      totalAssets: "90,515.94",
      totalLiabilities: "90,515.94",
      peRatio: "41.28",
      psRatio: "2769.28",
      shares: "272,482,20",
      freeFloat: "272,482,20",
      naShare: "42m",
      bvPKR: "0.08",
      week52High: "90,515.94",
      week52Low: "41.28",
      week1Percent: "+5%",
      week1PercentValue: 5,
      month1Percent: "-5%",
      month1PercentValue: -5,
      month3Percent: "+5%",
      month3PercentValue: 5,
      month6Percent: "-5%",
      month6PercentValue: -5,
      year1Percent: "+5%",
      year1PercentValue: 5
    },
    { 
      id: "5", 
      name: "Sector Name", 
      marketCap: "90,515.94", 
      todaysChange: "-0.902", 
      todaysChangeValue: -0.902, 
      weight: "-0.902", 
      weightValue: -0.902, 
      constituents: "42m", 
      pat: "42m", 
      sales: "1.36x",
      salesGrowth: "+0.902",
      salesGrowthValue: 0.902,
      epsGrowth: "+0.902",
      epsGrowthValue: 0.902,
      salesTTM: "90,515.94",
      pat5Years: "42m",
      totalAssets: "90,515.94",
      totalLiabilities: "90,515.94",
      peRatio: "41.28",
      psRatio: "2769.28",
      shares: "272,482,20",
      freeFloat: "272,482,20",
      naShare: "42m",
      bvPKR: "0.08",
      week52High: "90,515.94",
      week52Low: "41.28",
      week1Percent: "+5%",
      week1PercentValue: 5,
      month1Percent: "-5%",
      month1PercentValue: -5,
      month3Percent: "+5%",
      month3PercentValue: 5,
      month6Percent: "-5%",
      month6PercentValue: -5,
      year1Percent: "+5%",
      year1PercentValue: 5
    },
  ];

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };


  return (
    <div className="bg-white rounded-xl border border-gray-200">
      {/* Header with Tabs and Search */}
      <div className="p-5 pb-0">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-4">
          <h3 className="font-semibold text-gray-900 text-lg">All Sectors</h3>
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            {/* Tabs */}
            <div className="flex items-center gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1.5 text-sm font-medium rounded-full transition-colors cursor-pointer ${
                    activeTab === tab
                      ? "bg-primary text-white"
                      : "bg-[#f8f9fa] text-[#010409] hover:text-gray-900 border border-gray-200"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Search */}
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
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto pb-4">
        <div className=" border-t-2 border-gray-200 overflow-hidden">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                {activeTab === "Overview" ? (
                  <>
                    <th className="px-4 py-5 text-left text-xs font-medium text-gray-900 whitespace-nowrap">
                      <button
                        onClick={() => handleSort("sectors")}
                        className="flex items-center gap-4 cursor-pointer"
                      >
                        <span className="text-[#727A90] font-semibold">Sectors</span>
                        <ChevronHeadIcon />
                      </button>
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">
                      Market Cap
                    </th>
                    <th className="px-4 py-5 text-left text-xs font-medium text-gray-900 whitespace-nowrap">
                      <button
                        onClick={() => handleSort("todaysChange")}
                        className="flex items-center gap-4 cursor-pointer"
                      >
                        <span className="text-[#727A90] font-semibold">Today&apos;s Change</span>
                        <ChevronHeadIcon />
                      </button>
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">
                      Weight %
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-[#727A90] whitespace-nowrap">
                      Constituents
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-[#727A90] whitespace-nowrap">
                      PAT ( 5 Years)
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-[#727A90] whitespace-nowrap">
                      Sales ( 5 Years)
                    </th>
                  </>
                ) : activeTab === "Financials" ? (
                  <>
                    <th className="px-4 py-5 text-left text-xs font-medium text-gray-900 whitespace-nowrap">
                      <button
                        onClick={() => handleSort("sectors")}
                        className="flex items-center gap-4 cursor-pointer"
                      >
                        <span className="text-[#727A90] font-semibold">Sectors</span>
                        <ChevronHeadIcon />
                      </button>
                    </th>
                    <th className="px-4 py-5 text-left text-xs font-medium text-gray-900 whitespace-nowrap">
                      <button
                        onClick={() => handleSort("salesGrowth")}
                        className="flex items-center gap-4 cursor-pointer"
                      >
                        <span className="text-[#727A90] font-semibold">Sales Growth</span>
                        <ChevronHeadIcon />
                      </button>
                    </th>
                    <th className="px-4 py-5 text-left text-xs font-medium text-gray-900 whitespace-nowrap">
                      <button
                        onClick={() => handleSort("epsGrowth")}
                        className="flex items-center gap-4 cursor-pointer"
                      >
                        <span className="text-[#727A90] font-semibold">EPS Growth</span>
                        <ChevronHeadIcon />
                      </button>
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">
                      Sales (PKR TTM)
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">
                      PAT (5 Years)
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">
                      Total Assets
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">
                      Total Liabilities
                    </th>
                  </>
                ) : activeTab === "Valuations" ? (
                  <>
                    <th className="px-4 py-5 text-left text-xs font-medium text-gray-900 whitespace-nowrap">
                      <button
                        onClick={() => handleSort("sectors")}
                        className="flex items-center gap-4 cursor-pointer"
                      >
                        <span className="text-[#727A90] font-semibold">Sectors</span>
                        <ChevronHeadIcon />
                      </button>
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">
                      Market Cap
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">
                      PE Ratio
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">
                      PS Ratio
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">
                      Shares
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">
                      Free Float
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">
                      NA.Share
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">
                      BV (PKR)
                    </th>
                  </>
                ) : activeTab === "Performance" ? (
                  <>
                    <th className="px-4 py-5 text-left text-xs font-medium text-gray-900 whitespace-nowrap">
                      <button
                        onClick={() => handleSort("sectors")}
                        className="flex items-center gap-4 cursor-pointer"
                      >
                        <span className="text-[#727A90] font-semibold">Sectors</span>
                        <ChevronHeadIcon />
                      </button>
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">
                      52 Week High
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">
                      52 Week Low
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">
                      1 Week %
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">
                      1 Month %
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">
                      3 Month %
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">
                      6 Month %
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">
                      1 Year %
                    </th>
                  </>
                ) : (
                  <>
                    <th className="px-4 py-5 text-left text-xs font-medium text-gray-900 whitespace-nowrap">
                      <button
                        onClick={() => handleSort("sectors")}
                        className="flex items-center gap-4 cursor-pointer"
                      >
                        <span className="text-[#727A90] font-semibold">Sectors</span>
                        <ChevronHeadIcon />
                      </button>
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">
                      Market Cap
                    </th>
                    <th className="px-4 py-5 text-left text-xs font-medium text-gray-900 whitespace-nowrap">
                      <button
                        onClick={() => handleSort("todaysChange")}
                        className="flex items-center gap-4 cursor-pointer"
                      >
                        <span className="text-[#727A90] font-semibold">Today&apos;s Change</span>
                        <ChevronHeadIcon />
                      </button>
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">
                      Weight %
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-[#727A90] whitespace-nowrap">
                      Constituents
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-[#727A90] whitespace-nowrap">
                      PAT ( 5 Years)
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-[#727A90] whitespace-nowrap">
                      Sales ( 5 Years)
                    </th>
                  </>
                )}
              </tr>
            </thead>
            <tbody className="bg-white">
              {sectorData.map((row, index) => (
                <tr
                  key={row.id}
                  onClick={() => router.push(`/dashboard/sectors?name=${encodeURIComponent(row.name)}&id=${row.id}`)}
                  className={`${
                    index !== sectorData.length - 1 ? "border-b border-gray-200" : ""
                  } ${
                    index % 2 === 0 ? "bg-white" : "bg-gray-50"
                  } hover:bg-gray-100 transition-colors cursor-pointer`}
                >
                  {activeTab === "Overview" ? (
                    <>
                      <td className="px-4 py-5 text-sm whitespace-nowrap">
                        <span className="text-[#010409] font-medium">{row.name}</span>
                      </td>
                      <td className="px-4 py-5 text-sm whitespace-nowrap">
                        <span className="text-[#010409]">{row.marketCap}</span>
                      </td>
                      <td className="px-4 py-5 text-sm whitespace-nowrap">
                        <span
                          className={`font-medium ${
                            row.todaysChangeValue >= 0 ? "text-[#34C759]" : "text-[#FF3B30]"
                          }`}
                        >
                          {row.todaysChange}
                        </span>
                      </td>
                      <td className="px-4 py-5 text-sm whitespace-nowrap">
                        <span
                          className={`font-medium ${
                            row.weightValue >= 0 ? "text-[#34C759]" : "text-[#FF3B30]"
                          }`}
                        >
                          {row.weight}
                        </span>
                      </td>
                      <td className="px-4 py-5 text-sm text-center whitespace-nowrap">
                        <span className="text-[#010409]">{row.constituents}</span>
                      </td>
                      <td className="px-4 py-5 text-sm text-center whitespace-nowrap">
                        <span className="text-[#010409]">{row.pat}</span>
                      </td>
                      <td className="px-4 py-5 text-sm text-center whitespace-nowrap">
                        <span className="text-[#010409]">{row.sales}</span>
                      </td>
                    </>
                  ) : activeTab === "Financials" ? (
                    <>
                      <td className="px-4 py-5 text-sm whitespace-nowrap">
                        <span className="text-[#010409] font-medium">{row.name}</span>
                      </td>
                      <td className="px-4 py-5 text-sm whitespace-nowrap">
                        <span
                          className={`font-medium ${
                            row.salesGrowthValue >= 0 ? "text-[#34C759]" : "text-[#FF3B30]"
                          }`}
                        >
                          {row.salesGrowth}
                        </span>
                      </td>
                      <td className="px-4 py-5 text-sm whitespace-nowrap">
                        <span
                          className={`font-medium ${
                            row.epsGrowthValue >= 0 ? "text-[#34C759]" : "text-[#FF3B30]"
                          }`}
                        >
                          {row.epsGrowth}
                        </span>
                      </td>
                      <td className="px-4 py-5 text-sm whitespace-nowrap">
                        <span className="text-[#010409]">{row.salesTTM}</span>
                      </td>
                      <td className="px-4 py-5 text-sm whitespace-nowrap">
                        <span className="text-[#010409]">{row.pat5Years}</span>
                      </td>
                      <td className="px-4 py-5 text-sm whitespace-nowrap">
                        <span className="text-[#010409]">{row.totalAssets}</span>
                      </td>
                      <td className="px-4 py-5 text-sm whitespace-nowrap">
                        <span className="text-[#010409]">{row.totalLiabilities}</span>
                      </td>
                    </>
                  ) : activeTab === "Valuations" ? (
                    <>
                      <td className="px-4 py-5 text-sm whitespace-nowrap">
                        <span className="text-[#010409] font-medium">{row.name}</span>
                      </td>
                      <td className="px-4 py-5 text-sm whitespace-nowrap">
                        <span className="text-[#010409]">{row.marketCap}</span>
                      </td>
                      <td className="px-4 py-5 text-sm whitespace-nowrap">
                        <span className="text-[#010409]">{row.peRatio}</span>
                      </td>
                      <td className="px-4 py-5 text-sm whitespace-nowrap">
                        <span className="text-[#010409]">{row.psRatio}</span>
                      </td>
                      <td className="px-4 py-5 text-sm whitespace-nowrap">
                        <span className="text-[#010409]">{row.shares}</span>
                      </td>
                      <td className="px-4 py-5 text-sm whitespace-nowrap">
                        <span className="text-[#010409]">{row.freeFloat}</span>
                      </td>
                      <td className="px-4 py-5 text-sm whitespace-nowrap">
                        <span className="text-[#010409]">{row.naShare}</span>
                      </td>
                      <td className="px-4 py-5 text-sm whitespace-nowrap">
                        <span className="text-[#010409]">{row.bvPKR}</span>
                      </td>
                    </>
                  ) : activeTab === "Performance" ? (
                    <>
                      <td className="px-4 py-5 text-sm whitespace-nowrap">
                        <span className="text-[#010409] font-medium">{row.name}</span>
                      </td>
                      <td className="px-4 py-5 text-sm whitespace-nowrap">
                        <span className="text-[#010409]">{row.week52High}</span>
                      </td>
                      <td className="px-4 py-5 text-sm whitespace-nowrap">
                        <span className="text-[#010409]">{row.week52Low}</span>
                      </td>
                      <td className="px-4 py-5 text-sm whitespace-nowrap">
                        <span
                          className={`font-medium ${
                            row.week1PercentValue >= 0 ? "text-[#34C759]" : "text-[#FF3B30]"
                          }`}
                        >
                          {row.week1Percent}
                        </span>
                      </td>
                      <td className="px-4 py-5 text-sm whitespace-nowrap">
                        <span
                          className={`font-medium ${
                            row.month1PercentValue >= 0 ? "text-[#34C759]" : "text-[#FF3B30]"
                          }`}
                        >
                          {row.month1Percent}
                        </span>
                      </td>
                      <td className="px-4 py-5 text-sm whitespace-nowrap">
                        <span
                          className={`font-medium ${
                            row.month3PercentValue >= 0 ? "text-[#34C759]" : "text-[#FF3B30]"
                          }`}
                        >
                          {row.month3Percent}
                        </span>
                      </td>
                      <td className="px-4 py-5 text-sm whitespace-nowrap">
                        <span
                          className={`font-medium ${
                            row.month6PercentValue >= 0 ? "text-[#34C759]" : "text-[#FF3B30]"
                          }`}
                        >
                          {row.month6Percent}
                        </span>
                      </td>
                      <td className="px-4 py-5 text-sm whitespace-nowrap">
                        <span
                          className={`font-medium ${
                            row.year1PercentValue >= 0 ? "text-[#34C759]" : "text-[#FF3B30]"
                          }`}
                        >
                          {row.year1Percent}
                        </span>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="px-4 py-5 text-sm whitespace-nowrap">
                        <span className="text-[#010409] font-medium">{row.name}</span>
                      </td>
                      <td className="px-4 py-5 text-sm whitespace-nowrap">
                        <span className="text-[#010409]">{row.marketCap}</span>
                      </td>
                      <td className="px-4 py-5 text-sm whitespace-nowrap">
                        <span
                          className={`font-medium ${
                            row.todaysChangeValue >= 0 ? "text-[#34C759]" : "text-[#FF3B30]"
                          }`}
                        >
                          {row.todaysChange}
                        </span>
                      </td>
                      <td className="px-4 py-5 text-sm whitespace-nowrap">
                        <span
                          className={`font-medium ${
                            row.weightValue >= 0 ? "text-[#34C759]" : "text-[#FF3B30]"
                          }`}
                        >
                          {row.weight}
                        </span>
                      </td>
                      <td className="px-4 py-5 text-sm text-center whitespace-nowrap">
                        <span className="text-[#010409]">{row.constituents}</span>
                      </td>
                      <td className="px-4 py-5 text-sm text-center whitespace-nowrap">
                        <span className="text-[#010409]">{row.pat}</span>
                      </td>
                      <td className="px-4 py-5 text-sm text-center whitespace-nowrap">
                        <span className="text-[#010409]">{row.sales}</span>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}