"use client";

import React from "react";

// Sort Icon
const SortIcon = () => (
    <svg width="13" height="21" viewBox="0 0 13 21" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10.2842 7.93066C10.3335 7.98001 10.4184 7.98001 10.4678 7.93066C10.5168 7.88127 10.517 7.7963 10.4678 7.74707L7.07129 4.35156C6.84585 4.12621 6.5487 4.01083 6.25098 4.01074C5.95307 4.01074 5.65523 4.12602 5.42969 4.35156L2.03418 7.74707C1.98484 7.79641 1.98484 7.88132 2.03418 7.93066C2.08352 7.98001 2.16843 7.98001 2.21777 7.93066L5.61328 4.53516C5.96493 4.18351 6.53598 4.18362 6.8877 4.53516L10.2842 7.93066Z" fill="#010409" stroke="#80868B" stroke-width="0.520833"/>
    <path d="M10.2842 13.0693C10.3335 13.02 10.4184 13.02 10.4678 13.0693C10.5168 13.1187 10.517 13.2037 10.4678 13.2529L7.07129 16.6484C6.84585 16.8738 6.5487 16.9892 6.25098 16.9893C5.95307 16.9893 5.65523 16.874 5.42969 16.6484L2.03418 13.2529C1.98484 13.2036 1.98484 13.1187 2.03418 13.0693C2.08352 13.02 2.16843 13.02 2.21777 13.0693L5.61328 16.4648C5.96493 16.8165 6.53598 16.8164 6.8877 16.4648L10.2842 13.0693Z" fill="#010409" stroke="#80868B" stroke-width="0.520833"/>
    </svg>
    
);

interface RatioRow {
    label: string;
    values: string[];
}

interface RatiosData {
    years: string[];
    rows: RatioRow[];
}

export default function Ratios() {
    const ratiosData: RatiosData = {
        years: ["2025", "2024", "2023", "2022", "2021"],
        rows: [
            {
                label: "Groos Profit Margin%",
                values: ["1.65", "8.25", "4.55", "2.00", "5.00"],
            },
            {
                label: "Net Profit Margin %",
                values: ["0.98", "0.42", "18.52", "12.0", "32.58"],
            },
            {
                label: "EPS Growth %",
                values: ["0.42", "12.0", "0.98", "0.98", "0.98"],
            },
            {
                label: "PEG",
                values: ["0.03", "0.04", "0.05", "0.08", "0.08"],
            },
        ],
    };

    return (
        <div className="w-full bg-white rounded-lg p-6 border border-gray-200">
            {/* Ratios Header */}
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Ratios</h3>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full">
                    {/* Table Header */}
                    <thead>
                        <tr>
                            <th className="text-left py-3 pr-4 w-48"></th>
                            {ratiosData.years.map((year, index) => (
                                <th key={index} className="text-left py-3 px-4">
                                    <div className="flex items-center gap-1 text-sm font-normal text-gray-400">
                                        <span>{year}</span>
                                        <SortIcon />
                                    </div>
                                </th>
                            ))}
                        </tr>
                    </thead>

                    {/* Table Body */}
                    <tbody>
                        {ratiosData.rows.map((row, rowIndex) => (
                            <tr key={rowIndex} className="border-t border-gray-200">
                                <td className="py-5 pr-4 text-sm font-medium text-gray-900 w-48">
                                    {row.label}
                                </td>
                                {row.values.map((value, valueIndex) => (
                                    <td key={valueIndex} className="py-5 px-4 text-sm text-gray-900">
                                        {value}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}