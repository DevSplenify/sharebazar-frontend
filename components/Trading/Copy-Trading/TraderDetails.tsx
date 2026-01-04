"use client";

import React, { useState } from "react";
import Image from "next/image";
import PerformanceChart from "./PerformanceChart";
import TransactionItem from "./TransactionItem";
import { transactions } from "./transactionsData";
import SpotCopySettingsModal from "./SpotCopySettingsModal";

interface TraderDetailsProps {
  traderId?: number;
}

export default function TraderDetails({ traderId = 1 }: TraderDetailsProps) {
  const [activeTab, setActiveTab] = useState<"Holdings" | "Trade History" | "Copy Trading">(
    "Trade History"
  );
  const [isCopyModalOpen, setIsCopyModalOpen] = useState(false);

  return (
    <div className="w-full h-full bg-white border border-gray-200 rounded-lg flex flex-col">
      {/* Trader Profile Header */}
      <div className="px-4 pt-6 pb-4">
        {/* Top Row: Title on Left, Buttons on Right */}
        <div className="flex items-start justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">Trader Details</h2>
          <div className="flex gap-2">
            <button className="px-4 py-1.5 border border-gray-300 rounded-full text-xs font-medium text-gray-900 bg-white hover:bg-gray-50 transition-colors">
              Mock
            </button>
            <button
              onClick={() => setIsCopyModalOpen(true)}
              className="px-4 py-1.5 bg-primary text-white rounded-full text-xs font-medium hover:bg-primary/90 transition-colors cursor-pointer"
            >
              Copy
            </button>
          </div>
        </div>

        {/* Avatar Row: Avatar with Title/Metrics on Left, Badge on Right */}
        <div className="flex items-start justify-between gap-4 mb-4 pt-4">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 relative">
              <Image
                src="/user.png"
                alt="TraderGoat"
                fill
                className="object-cover"
              />
            </div>
            {/* Title and Metrics */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900">TraderGoat</h3>
              <span className="text-sm text-gray-500">79/300</span>
            </div>
          </div>
          {/* Rating Badge on Right */}
          <div className="flex items-center gap-1 px-3 py-1.5 bg-white border border-gray-200 rounded-full shrink-0">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8.00887 2.04754L9.03554 4.10087C9.17554 4.38671 9.54887 4.66087 9.86387 4.71337L11.7247 5.02254C12.9147 5.22087 13.1947 6.08421 12.3372 6.93587L10.8905 8.38254C10.6455 8.62754 10.5114 9.10004 10.5872 9.43837L11.0014 11.2292C11.328 12.6467 10.5755 13.195 9.32137 12.4542L7.5772 11.4217C7.2622 11.235 6.74304 11.235 6.4222 11.4217L4.67804 12.4542C3.4297 13.195 2.67137 12.6409 2.99804 11.2292L3.4122 9.43837C3.48804 9.10004 3.35387 8.62754 3.10887 8.38254L1.6622 6.93587C0.810536 6.08421 1.0847 5.22087 2.2747 5.02254L4.13554 4.71337C4.4447 4.66087 4.81804 4.38671 4.95804 4.10087L5.9847 2.04754C6.5447 0.933372 7.4547 0.933372 8.00887 2.04754Z" fill="#FFCC00" />
            </svg>

            <span className="text-xs font-medium text-[#737B98]">29782</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-[#737B98] leading-relaxed">
          Meet Alex, a seasoned trader with over a decade of experience in the financial markets.
          Specializing in stocks and commodities, Alex has a proven track record of successful
          investments and a deep understanding of market trends.
        </p>
      </div>
      <div className="px-4">
      <div className="border-b border-gray-200"></div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6 custom-scrollbar">
        {/* Overview */}
        <div>
          <h4 className="text-base font-semibold text-gray-900 mb-3">Overview</h4>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-[#737B98] font-semibold mb-1">Days Trading</p>
              <p className="text-sm font-bold text-gray-900">3272</p>
            </div>
            <div>
              <p className="text-xs text-[#737B98] font-semibold mb-1">Copiers</p>
              <p className="text-sm font-bold text-gray-900">1000/1000</p>
            </div>
            <div>
              <p className="text-xs text-[#737B98] font-semibold mb-1">Min. Copy Amount</p>
              <p className="text-sm font-bold text-gray-900">10,00/100.0</p>
            </div>
            <div>
              <p className="text-xs text-[#737B98] font-semibold mb-1">Total Copiers</p>
              <p className="text-sm font-bold text-gray-900">6317</p>
            </div>
            <div>
              <p className="text-xs text-[#737B98] font-semibold mb-1">Profit Shifting</p>
              <p className="text-sm font-bold text-gray-900">10.00%</p>
            </div>
          </div>
        </div>
        <div className="border-b border-gray-200"></div>

        {/* Performance */}
        <div>
          <h4 className="text-base font-semibold text-gray-900 mb-3">Performance</h4>
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div>
              <p className="text-xs text-[#737B98] font-semibold mb-1">30D ROI</p>
              <p className="text-sm font-bold text-[#34C759]">+13.83%</p>
            </div>
            <div>
              <p className="text-xs text-[#737B98] font-semibold mb-1">30D ROI</p>
              <p className="text-sm font-bold text-[#34C759]">+13.83%</p>
            </div>
            <div>
              <p className="text-xs text-[#737B98] font-semibold mb-1">AUM</p>
              <p className="text-sm font-bold text-gray-900">924,485.02</p>
            </div>
            <div>
              <p className="text-xs text-[#737B98] font-semibold mb-1">30D MDD</p>
              <p className="text-sm font-bold text-gray-900">7.39%</p>
            </div>
            <div>
              <p className="text-xs text-[#737B98] font-semibold mb-1">Sharpe Ratio</p>
              <p className="text-sm font-bold text-gray-900">1.23</p>
            </div>
            <div>
              <p className="text-xs text-[#737B98] font-semibold mb-1">Win Ratio</p>
              <p className="text-sm font-bold text-gray-900">98.53%</p>
            </div>
          </div>
          <div className="border-b border-gray-200"></div>
          {/* Performance Chart */}
          <PerformanceChart />
        </div>

        {/* Transaction History */}
        <div className="border border-gray-200 rounded-lg p-4">
          {/* Tabs */}
          <div className="flex gap-3 mb-4">
            {(["Holdings", "Trade History", "Copy Trading"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeTab === tab
                    ? "bg-primary text-white"
                    : "bg-[#F8F9FA] border border-[#E8EAED] text-gray-900 hover:bg-gray-50"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Transactions List */}
          <div className="space-y-3">
            {transactions.map((transaction) => (
              <TransactionItem key={transaction.id} transaction={transaction} />
            ))}
          </div>
        </div>
      </div>

      {/* Spot Copy Settings Modal */}
      <SpotCopySettingsModal
        isOpen={isCopyModalOpen}
        onClose={() => setIsCopyModalOpen(false)}
      />
    </div>
  );
}

