"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { Trader } from "./types";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip);

interface TraderCardProps {
  trader: Trader;
  isSelected: boolean;
  onClick: () => void;
}

export default function TraderCard({ trader, isSelected, onClick }: TraderCardProps) {
  const chartRef = useRef<ChartJS<"line">>(null);

  // Chart data - upward trend with fluctuations (peaks and valleys)
  // Starting low, ending high with multiple peaks throughout
  const chartData = [5, 8, 6, 62, 10, 15, 12, 18, 15, 22, 50, 25, 22, 28, 25, 30, 28, 32, 30, 35];
  const labels = chartData.map(() => "");

  const data = {
    labels,
    datasets: [
      {
        data: chartData,
        fill: true,
        borderColor: "#FF383C",
        borderWidth: 1.5,
        backgroundColor: (context: any) => {
          const chart = context.chart;
          const { ctx, chartArea } = chart;
          if (!chartArea) return "rgba(255, 56, 60, 0.3)";

          const gradient = ctx.createLinearGradient(
            0,
            chartArea.top,
            0,
            chartArea.bottom
          );
          gradient.addColorStop(0, "rgba(255, 56, 60, 0.3)");
          gradient.addColorStop(1, "rgba(255, 56, 60, 0)");
          return gradient;
        },
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 0,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: false },
    },
    scales: {
      x: { display: false },
      y: { display: false },
    },
    elements: {
      line: {
        tension: 0.4,
      },
    },
    interaction: {
      intersect: false,
    },
  };

  return (
    <div
      onClick={onClick}
      className={`bg-white border rounded-lg p-4 cursor-pointer transition-colors w-full ${
        isSelected ? "border-primary border bg-[#F2E9FD]" : "border-gray-200 hover:border-gray-300"
      }`}
    >
      {/* Top Row: Avatar, Title/Rank, Buttons */}
      <div className="flex items-start justify-between mb-4">
        {/* Left: Avatar and Title */}
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 relative">
            <Image
              src="/user.png"
              alt={trader.name}
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col">
            <h4 className="text-base font-bold text-gray-900">{trader.name}</h4>
            <span className="text-xs font-semibold text-[#737B98]">{trader.rank}</span>
          </div>
        </div>

        {/* Right: Buttons */}
        <div className="flex gap-2 shrink-0">
          <button
            onClick={(e) => {
              e.stopPropagation();
            }}
            className="px-3 py-1.5 border border-gray-300 rounded-full text-xs font-medium text-gray-900 bg-white hover:bg-gray-50 transition-colors"
          >
            Mock
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
            }}
            className="px-3 py-1.5 bg-primary text-white rounded-full text-xs font-medium hover:bg-primary/90 transition-colors"
          >
            Copy
          </button>
        </div>
      </div>

      {/* Performance Row: Label/Value on Left, Chart on Right */}
      <div className="flex items-end justify-between gap-4 mb-4">
        {/* Left: Performance Label and Value */}
        <div className="flex flex-col">
          <span className="text-xs text-[#737B98] font-semibold mb-1">Performance</span>
          <span className="text-lg font-bold text-[#FF383C]">{trader.performance}</span>
        </div>

        {/* Right: Area Chart */}
        <div className="w-[100px] h-[40px] shrink-0">
          <Line ref={chartRef} data={data} options={chartOptions as any} />
        </div>
      </div>

      {/* Metrics Row - 3 Columns */}
      <div className="grid grid-cols-3 gap-4">
        {/* Column 1 */}
        <div className="flex flex-col">
          <p className="text-xs text-[#737B98] font-semibold mb-1">30D ROI</p>
          <p className="text-sm font-bold text-[#34C759]">{trader.roi30d}</p>
          <p className="text-xs text-gray-500 mb-1 mt-3">30D MDD</p>
          <p className="text-sm font-bold text-gray-900">{trader.mdd30d}</p>
        </div>

        {/* Column 2 */}
        <div className="flex flex-col">
          <p className="text-xs text-[#737B98] font-semibold mb-1">30D ROI</p>
          <p className="text-sm font-bold text-[#34C759]">{trader.roi30d}</p>
          <p className="text-xs text-gray-500 mb-1 mt-3">Sharpe Ratio</p>
          <p className="text-sm font-bold text-gray-900">{trader.sharpeRatio}</p>
        </div>

        {/* Column 3 */}
        <div className="flex flex-col">
          <p className="text-xs text-[#737B98] font-semibold mb-1">AUM</p>
          <p className="text-sm font-bold text-gray-900">{trader.aum}</p>
        </div>
      </div>
    </div>
  );
}

