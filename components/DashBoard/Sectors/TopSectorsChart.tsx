"use client";

import React, { useRef, useEffect, useState } from "react";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend,
    Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { ChevronDownIcon } from "../GainersAndDecliners/Icons";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend,
    Filler
);

interface TopSectorsChartProps {
    selectedPeriod: string;
    onPeriodChange: (period: string) => void;
}

export default function TopSectorsChart({ selectedPeriod, onPeriodChange }: TopSectorsChartProps) {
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

    const data = {
        labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5"],
        datasets: [
            {
                label: "Sector Name",
                data: [55, 52, 90, 70, 65],
                borderColor: "#069B7E",
                backgroundColor: "transparent",
                tension: 0.4,
                pointRadius: 0,
                pointHoverRadius: 6,
                pointHoverBackgroundColor: "#069B7E",
                pointHoverBorderColor: "#fff",
                pointHoverBorderWidth: 2,
                borderWidth: 2.5,
            },
            {
                label: "Sector Name",
                data: [50, 65, 55, 50, 48],
                borderColor: "#22C55E",
                backgroundColor: "transparent",
                tension: 0.4,
                pointRadius: 0,
                pointHoverRadius: 6,
                pointHoverBackgroundColor: "#22C55E",
                pointHoverBorderColor: "#fff",
                pointHoverBorderWidth: 2,
                borderWidth: 2.5,
            },
            {
                label: "Sector Name",
                data: [35, 42, 48, 55, 52],
                borderColor: "#FACC15",
                backgroundColor: "transparent",
                tension: 0.4,
                pointRadius: 0,
                pointHoverRadius: 6,
                pointHoverBackgroundColor: "#FACC15",
                pointHoverBorderColor: "#fff",
                pointHoverBorderWidth: 2,
                borderWidth: 2.5,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
            mode: "index" as const,
            intersect: false,
        },
        plugins: {
            legend: {
                display: false,
            },
            tooltip: {
                backgroundColor: "#1f2937",
                titleColor: "#fff",
                bodyColor: "#fff",
                padding: 12,
                cornerRadius: 8,
                displayColors: true,
                boxPadding: 4,
            },
        },
        scales: {
            x: {
                grid: {
                    display: false,
                },
                border: {
                    display: false,
                },
                ticks: {
                    color: "#9CA3AF",
                    font: {
                        size: 11,
                    },
                },
            },
            y: {
                min: 0,
                max: 100,
                grid: {
                    color: "#F3F4F6",
                },
                border: {
                    display: false,
                },
                ticks: {
                    color: "#9CA3AF",
                    font: {
                        size: 11,
                    },
                    stepSize: 25,
                    padding: 10,
                    callback: function (value: number | string) {
                        return value + "%";
                    },
                },
            },
        },
    };

    const legendItems = [
        { color: "#069B7E", label: "Sector Name" },
        { color: "#22C55E", label: "Sector Name" },
        { color: "#FACC15", label: "Sector Name" },
    ];

    return (
        <div className="bg-white rounded-xl border border-gray-200 px-5 pt-5 h-full">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <div className=" flex items-center justify-center">
                        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="36" height="36" rx="18" fill="#069B7E" />
                            <path d="M15.4759 26.3327H20.4759C24.6426 26.3327 26.3092 24.666 26.3092 20.4993V15.4993C26.3092 11.3327 24.6426 9.66602 20.4759 9.66602H15.4759C11.3092 9.66602 9.64258 11.3327 9.64258 15.4993V20.4993C9.64258 24.666 11.3092 26.3327 15.4759 26.3327Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                            <path d="M9.64258 18.5841L14.6426 18.5674C15.2676 18.5674 15.9676 19.0424 16.2009 19.6257L17.1509 22.0257C17.3676 22.5674 17.7092 22.5674 17.9259 22.0257L19.8342 17.1841C20.0176 16.7174 20.3592 16.7007 20.5926 17.1424L21.4592 18.7841C21.7176 19.2757 22.3842 19.6757 22.9342 19.6757H26.3176" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>

                    </div>
                    <h3 className="font-semibold text-lg text-gray-900">Top Sectors</h3>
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

            {/* Chart */}
            <div className="h-[200px] mb-4">
                <Line data={data} options={options} />
            </div>

            {/* Legend */}
            <div className="flex items-center justify-start gap-6">
                {legendItems.map((item, index) => (
                    <div key={index} className="flex items-center gap-2">
                        <span
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: item.color }}
                        />
                        <span className="text-md text-[#010409]">{item.label}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}