"use client";

import React, { useState } from "react";

// Chevron Down Icon for dropdowns
const ChevronDownIcon = () => (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 4.5L6 7.5L9 4.5" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

// Checkmark Icon
const CheckIcon = () => (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M2.5 6L5 8.5L9.5 3.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

interface OrderPanelProps {
    symbol?: string;
}

export default function OrderPanel({ symbol = "CNERGY" }: OrderPanelProps) {
    const [activeTab, setActiveTab] = useState<"order" | "dom">("order");
    const [orderType, setOrderType] = useState<"market" | "limit" | "stop">("market");
    const [shares, setShares] = useState("1");
    const [usd, setUsd] = useState("1");
    const [takeProfit, setTakeProfit] = useState(true);
    const [stopLoss, setStopLoss] = useState(false);
    const [takeProfitPrice, setTakeProfitPrice] = useState("-0.020");
    const [takeProfitTicks, setTakeProfitTicks] = useState("75");
    const [stopLossPrice, setStopLossPrice] = useState("-0.020");
    const [stopLossTicks, setStopLossTicks] = useState("75");
    const [fillOutsideRTH, setFillOutsideRTH] = useState(false);

    // Custom Checkbox Component
    const Checkbox = ({ 
        checked, 
        onChange, 
        label 
    }: { 
        checked: boolean; 
        onChange: (checked: boolean) => void; 
        label: string;
    }) => (
        <label className="flex items-center gap-2 cursor-pointer">
            <div 
                onClick={() => onChange(!checked)}
                className={`w-5 h-5 rounded flex items-center justify-center transition-colors ${
                    checked 
                        ? "bg-primary" 
                        : "border-2 border-gray-300 bg-white"
                }`}
            >
                {checked && <CheckIcon />}
            </div>
            <span className="text-sm font-medium text-gray-900">{label}</span>
        </label>
    );

    // Input with +/= button
    const InputWithButton = ({
        value,
        onChange,
        placeholder = ""
    }: {
        value: string;
        onChange: (value: string) => void;
        placeholder?: string;
    }) => (
        <div className="flex border border-gray-200 rounded-lg overflow-hidden bg-white">
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="flex-1 px-3 py-2.5 text-sm bg-transparent focus:outline-none min-w-0"
            />
            <button className="px-3 py-2.5 text-sm text-gray-500 hover:text-gray-700 transition-colors cursor-pointer shrink-0 ">
                +/=
            </button>
        </div>
    );

    // Simple Input
    const SimpleInput = ({
        value,
        onChange,
        placeholder = ""
    }: {
        value: string;
        onChange: (value: string) => void;
        placeholder?: string;
    }) => (
        <div className="flex border border-gray-200 rounded-lg overflow-hidden">
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="flex-1 px-3 py-2.5 text-sm bg-transparent focus:outline-none min-w-0 w-full"
            />
        </div>
    );

    // Dropdown Select
    const DropdownSelect = ({
        value,
        options
    }: {
        value: string;
        options: string[];
    }) => (
        <button className="flex items-center gap-1 text-sm text-gray-900 cursor-pointer">
            <span>{value}</span>
            <ChevronDownIcon />
        </button>
    );

    return (
        <div className="h-full w-full border rounded-xl border-gray-200 bg-white flex flex-col shrink-0">
            {/* Tabs */}
            <div className="p-4">
                <div className="flex shrink-0 bg-gray-100 rounded-full p-1">
                    <button
                        onClick={() => setActiveTab("order")}
                        className={`flex-1 px-4 py-1.5 text-sm font-medium transition-all cursor-pointer rounded-full ${
                            activeTab === "order"
                                ? "text-gray-900 bg-white shadow-sm"
                                : "text-gray-600 hover:text-gray-900 bg-transparent"
                        }`}
                    >
                        Order
                    </button>
                    <button
                        onClick={() => setActiveTab("dom")}
                        className={`flex-1 px-4 py-1.5 text-sm font-medium transition-all cursor-pointer rounded-full ${
                            activeTab === "dom"
                                ? "text-gray-900 bg-white shadow-sm"
                                : "text-gray-600 hover:text-gray-900 bg-transparent"
                        }`}
                    >
                        DOM
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-4 pb-4">
                {activeTab === "order" && (
                    <div className="space-y-5">
                        {/* Order Type Tabs */}
                        <div className="flex border-b border-gray-200">
                            {(["market", "limit", "stop"] as const).map((type) => (
                                <button
                                    key={type}
                                    onClick={() => setOrderType(type)}
                                    className={`flex-1 px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer relative ${
                                        orderType === type
                                            ? "text-primary"
                                            : "text-gray-500 hover:text-gray-700"
                                    }`}
                                >
                                    {type.charAt(0).toUpperCase() + type.slice(1)}
                                    {orderType === type && (
                                        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
                                    )}
                                </button>
                            ))}
                        </div>

                        {/* Share and USD Row */}
                        <div className="grid grid-cols-2 gap-3">
                            {/* Share */}
                            <div>
                                <label className="block text-sm font-medium text-gray-900 mb-2">
                                    Share
                                </label>
                                <InputWithButton
                                    value={shares}
                                    onChange={setShares}
                                />
                            </div>

                            {/* USD */}
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <DropdownSelect value="USD" options={["USD", "PKR"]} />
                                </div>
                                <InputWithButton
                                    value={usd}
                                    onChange={setUsd}
                                />
                            </div>
                        </div>

                        {/* Exits - Take Profit */}
                        <div className="space-y-3">
                            <p className="text-sm font-medium text-gray-900">Exits</p>
                            <Checkbox
                                checked={takeProfit}
                                onChange={setTakeProfit}
                                label="Take Profit"
                            />

                            {/* Price and Ticks Row */}
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-sm font-medium text-gray-900 mb-2">
                                        Price
                                    </label>
                                    <SimpleInput
                                        value={takeProfitPrice}
                                        onChange={setTakeProfitPrice}
                                    />
                                </div>
                                <div>
                                    <div className="flex items-center mb-2">
                                        <DropdownSelect value="Ticks" options={["Ticks", "Points"]} />
                                    </div>
                                    <SimpleInput
                                        value={takeProfitTicks}
                                        onChange={setTakeProfitTicks}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Exits - Stop Loss */}
                        <div className="space-y-3">
                            <p className="text-sm font-medium text-gray-900">Exits</p>
                            <Checkbox
                                checked={stopLoss}
                                onChange={setStopLoss}
                                label="Stop Loss"
                            />

                            {/* Price and Ticks Row */}
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-sm font-medium text-gray-900 mb-2">
                                        Price
                                    </label>
                                    <SimpleInput
                                        value={stopLossPrice}
                                        onChange={setStopLossPrice}
                                    />
                                </div>
                                <div>
                                    <div className="flex items-center mb-2">
                                        <DropdownSelect value="Ticks" options={["Ticks", "Points"]} />
                                    </div>
                                    <SimpleInput
                                        value={stopLossTicks}
                                        onChange={setStopLossTicks}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Fill Outside RTH */}
                        <div className="pt-2">
                            <Checkbox
                                checked={fillOutsideRTH}
                                onChange={setFillOutsideRTH}
                                label="Fill take profit outside RTH"
                            />
                        </div>

                        {/* Order Info Section */}
                        <div className="pt-5 border-t border-gray-200 mt-12">
                            {/* Header */}
                            <h3 className="text-sm font-bold text-gray-900 mb-4">Order Info</h3>
                            
                            {/* Order Details */}
                            <div className="space-y-3 mb-5">
                                {/* Leverage */}
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-500">Leverage</span>
                                    <span className="text-sm font-medium text-gray-900">1:1</span>
                                </div>
                                
                                {/* Tick Value */}
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-500">Tick Value</span>
                                    <span className="text-sm font-medium text-gray-900">0.007 USD</span>
                                </div>
                                
                                {/* Trade Value */}
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-500">Trade Value</span>
                                    <span className="text-sm font-medium text-gray-900">0.003 USD</span>
                                </div>
                            </div>
                            
                            {/* Action Buttons */}
                            <div className="space-y-3">
                                {/* Buy Button */}
                                <button className="w-full bg-primary hover:bg-[#7020D4] transition-colors rounded-full py-3 px-8 flex items-center justify-between text-white ">
                                    <span className="text-sm">Buy</span>
                                    <span className="text-sm">1 CNE | MKT</span>
                                </button>
                                
                                {/* Sell Button */}
                                <button className="w-full  bg-[#FF3B30] hover:bg-red-600 transition-colors rounded-full py-3 px-8 flex items-center justify-between text-white ">
                                    <span className="text-sm">Sell</span>
                                    <span className="text-sm">1 CNE | MKT</span>
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === "dom" && (
                    <div className="flex items-center justify-center h-full text-gray-500">
                        <p className="text-sm">DOM (Depth of Market) Coming Soon</p>
                    </div>
                )}
            </div>
        </div>
    );
}