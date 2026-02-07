"use client";

import React, { useState } from "react";
import {
  CNERGYIcon,
  BOPIcon,
  WTLIcon,
} from "@components/Svgs/StockName/StockName";

interface SpotCopySettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SpotCopySettingsModal({
  isOpen,
  onClose,
}: SpotCopySettingsModalProps) {
  const [tradeType, setTradeType] = useState<"fixedRatio" | "fixedAmount">(
    "fixedRatio"
  );
  const [copyPerOrder, setCopyPerOrder] = useState("10-1000");
  const [copyAmount, setCopyAmount] = useState("10-1000");
  const [stopLoss, setStopLoss] = useState("0-95");

  const personalPairs = [
    {
      name: "CNERGY",
      icon: <CNERGYIcon />,
      change: "-2.35%",
      amount: "Rs102.737,06",
    },
    {
      name: "BOP",
      icon: <BOPIcon />,
      change: "-1.15%",
      amount: "Rs104.200,50",
    },
    {
      name: "WTL",
      icon: <WTLIcon />,
      change: "-0.75%",
      amount: "Rs101.500,00",
    },
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 bg-opacity-70">
      <div className="bg-white rounded-lg w-full max-w-3xl mx-4 shadow-xl max-h-[90vh] overflow-y-auto scrollbar-hide">
        {/* Header */}
        <div className="flex items-center justify-between p-6">
          <h2 className="text-xl font-bold text-gray-900">Spot Copy Settings</h2>
          <button
            onClick={onClose}
            className="p-1 cursor-pointer hover:bg-gray-100 rounded-full transition-colors"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 22.75C6.07 22.75 1.25 17.93 1.25 12C1.25 6.07 6.07 1.25 12 1.25C17.93 1.25 22.75 6.07 22.75 12C22.75 17.93 17.93 22.75 12 22.75ZM12 2.75C6.9 2.75 2.75 6.9 2.75 12C2.75 17.1 6.9 21.25 12 21.25C17.1 21.25 21.25 17.1 21.25 12C21.25 6.9 17.1 2.75 12 2.75Z"
                fill="#010409"
              />
              <path
                d="M9.16937 15.5804C8.97937 15.5804 8.78938 15.5104 8.63938 15.3604C8.34938 15.0704 8.34938 14.5904 8.63938 14.3004L14.2994 8.64035C14.5894 8.35035 15.0694 8.35035 15.3594 8.64035C15.6494 8.93035 15.6494 9.41035 15.3594 9.70035L9.69937 15.3604C9.55937 15.5104 9.35937 15.5804 9.16937 15.5804Z"
                fill="#010409"
              />
              <path
                d="M14.8294 15.5804C14.6394 15.5804 14.4494 15.5104 14.2994 15.3604L8.63938 9.70035C8.34938 9.41035 8.34938 8.93035 8.63938 8.64035C8.92937 8.35035 9.40937 8.35035 9.69937 8.64035L15.3594 14.3004C15.6494 14.5904 15.6494 15.0704 15.3594 15.3604C15.2094 15.5104 15.0194 15.5804 14.8294 15.5804Z"
                fill="#010409"
              />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="px-6 space-y-6">
          {/* Trade Type Section */}
          <div>
            <label className="block text-sm font-base text-black mb-3">
              Trade Type
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => setTradeType("fixedRatio")}
                className={`flex-1 px-4 py-2.5 rounded-lg border-2 text-sm font-base transition-colors cursor-pointer ${tradeType === "fixedRatio"
                  ? "bg-[#e6f7f4] border-primary text-black"
                  : "bg-gray-50 border-gray-300 text-black hover:bg-gray-100"
                  }`}
              >
                Fixed Ratio
              </button>
              <button
                onClick={() => setTradeType("fixedAmount")}
                className={`flex-1 px-4 py-2.5 rounded-lg border-2 text-sm font-base transition-colors cursor-pointer ${tradeType === "fixedAmount"
                  ? "bg-[#e6f7f4] border-primary text-black"
                  : "bg-gray-50 border-gray-300 text-black hover:bg-gray-100"
                  }`}
              >
                Fixed Amount
              </button>
            </div>
          </div>

          {/* Copy Per Order Section */}
          <div>
            <label className="block text-sm font-base text-black mb-2">
              Copy Per Order
            </label>
            <div className="flex items-center border-2 border-primary rounded-lg overflow-hidden bg-[#e6f7f4]">
              <input
                type="text"
                value={copyPerOrder}
                onChange={(e) => setCopyPerOrder(e.target.value)}
                placeholder="10-1000"
                className="flex-1 px-4 py-3 text-sm bg-transparent text-gray-900 focus:outline-none"
              />
              <span className="px-3 py-3 text-sm bg-transparent text-gray-700">RS</span>
              <button className="px-4 py-3 text-sm font-medium text-primary bg-transparent hover:bg-primary/10 transition-colors cursor-pointer">
                MAX
              </button>
            </div>
          </div>

          {/* Copy Amount Section */}
          <div>
            <label className="block text-sm font-base text-black mb-2">
              Copy Amount
            </label>
            <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden bg-[#F8F9FA]">
              <input
                type="text"
                value={copyAmount}
                onChange={(e) => setCopyAmount(e.target.value)}
                placeholder="10-1000"
                className="flex-1 px-4 py-3 text-sm text-gray-900 bg-transparent focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <span className="px-3 py-3 text-sm text-gray-700 bg-transparent">RS</span>
            </div>
            {/* Available in Spot Information */}
            <div className="flex items-start gap-2 mt-2">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7.99967 1.33301C4.32634 1.33301 1.33301 4.32634 1.33301 7.99967C1.33301 11.673 4.32634 14.6663 7.99967 14.6663C11.673 14.6663 14.6663 11.673 14.6663 7.99967C14.6663 4.32634 11.673 1.33301 7.99967 1.33301ZM7.49967 5.33301C7.49967 5.05967 7.72634 4.83301 7.99967 4.83301C8.27301 4.83301 8.49967 5.05967 8.49967 5.33301V8.66634C8.49967 8.93967 8.27301 9.16634 7.99967 9.16634C7.72634 9.16634 7.49967 8.93967 7.49967 8.66634V5.33301ZM8.61301 10.9197C8.57967 11.0063 8.53301 11.073 8.47301 11.1397C8.40634 11.1997 8.33301 11.2463 8.25301 11.2797C8.17301 11.313 8.08634 11.333 7.99967 11.333C7.91301 11.333 7.82634 11.313 7.74634 11.2797C7.66634 11.2463 7.59301 11.1997 7.52634 11.1397C7.46634 11.073 7.41967 11.0063 7.38634 10.9197C7.35301 10.8397 7.33301 10.753 7.33301 10.6663C7.33301 10.5797 7.35301 10.493 7.38634 10.413C7.41967 10.333 7.46634 10.2597 7.52634 10.193C7.59301 10.133 7.66634 10.0863 7.74634 10.053C7.90634 9.98634 8.09301 9.98634 8.25301 10.053C8.33301 10.0863 8.40634 10.133 8.47301 10.193C8.53301 10.2597 8.57967 10.333 8.61301 10.413C8.64634 10.493 8.66634 10.5797 8.66634 10.6663C8.66634 10.753 8.64634 10.8397 8.61301 10.9197Z" fill="#2B2A2F" />
              </svg>

              <p className="text-xs text-[#737B98] font-medium">
                Available in spot 300,00.20 RS
              </p>
            </div>
          </div>

          {/* Total Stop Loss Section */}
          <div>
            <label className="block text-sm font-base text-gray-700 mb-2">
              <span className="text-black">Total Stop Loss </span>
              <span className="text-[#9AA0A6]">(Recommended)</span>
            </label>
            <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden bg-[#F8F9FA]">
              <input
                type="text"
                value={stopLoss}
                onChange={(e) => setStopLoss(e.target.value)}
                placeholder="0-95"
                className="flex-1 px-4 py-3 text-sm text-gray-900 bg-transparent focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <span className="px-3 py-3 text-sm text-gray-700 bg-transparent">%</span>
            </div>
            {/* Stop Loss Explanation */}
            <div className="flex items-start gap-2 mt-2">
              <svg width="25" height="25" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7.99967 1.33301C4.32634 1.33301 1.33301 4.32634 1.33301 7.99967C1.33301 11.673 4.32634 14.6663 7.99967 14.6663C11.673 14.6663 14.6663 11.673 14.6663 7.99967C14.6663 4.32634 11.673 1.33301 7.99967 1.33301ZM7.49967 5.33301C7.49967 5.05967 7.72634 4.83301 7.99967 4.83301C8.27301 4.83301 8.49967 5.05967 8.49967 5.33301V8.66634C8.49967 8.93967 8.27301 9.16634 7.99967 9.16634C7.72634 9.16634 7.49967 8.93967 7.49967 8.66634V5.33301ZM8.61301 10.9197C8.57967 11.0063 8.53301 11.073 8.47301 11.1397C8.40634 11.1997 8.33301 11.2463 8.25301 11.2797C8.17301 11.313 8.08634 11.333 7.99967 11.333C7.91301 11.333 7.82634 11.313 7.74634 11.2797C7.66634 11.2463 7.59301 11.1997 7.52634 11.1397C7.46634 11.073 7.41967 11.0063 7.38634 10.9197C7.35301 10.8397 7.33301 10.753 7.33301 10.6663C7.33301 10.5797 7.35301 10.493 7.38634 10.413C7.41967 10.333 7.46634 10.2597 7.52634 10.193C7.59301 10.133 7.66634 10.0863 7.74634 10.053C7.90634 9.98634 8.09301 9.98634 8.25301 10.053C8.33301 10.0863 8.40634 10.133 8.47301 10.193C8.53301 10.2597 8.57967 10.333 8.61301 10.413C8.64634 10.493 8.66634 10.5797 8.66634 10.6663C8.66634 10.753 8.64634 10.8397 8.61301 10.9197Z" fill="#2B2A2F" />
              </svg>
              <p className="text-xs text-[#737B98] font-medium leading-relaxed">
                When the total copied amount of the copier (total copied amount +
                copied amount + unrealized PNL and loss + realized PNL (reaches
                -USDC a stop loss market order will be trigered to sell all stocks.
              </p>
            </div>
          </div>

          {/* Personal Pair Preferences Section */}
          <div>
            <label className="block text-sm font-base text-black mb-2">
              Personal Pair Preferences
            </label>
            <div className="space-y-3">
              {personalPairs.map((pair, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-3 border-b border-gray-200  hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 flex items-center justify-center shrink-0">
                      {pair.icon}
                    </div>
                    <span className="text-sm font-medium text-gray-900">
                      {pair.name}
                    </span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-sm font-medium text-[#F65555]">
                      {pair.change}
                    </span>
                    <span className="text-xs text-[#737B98] font-medium">{pair.amount}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="flex gap-3 justify-end px-6 pb-4 pt-6">
          <button
            onClick={onClose}
            className="px-4 py-2.5 border-2 border-gray-300 rounded-full text-sm font-base text-gray-900 bg-white hover:bg-gray-50 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              // Handle start trade logic here
              onClose();
            }}
            className="px-4 py-2.5 bg-primary text-white rounded-full text-sm font-base hover:bg-primary/90 transition-colors cursor-pointer"
          >
            Start Trade
          </button>
        </div>
      </div>
    </div>
  );
}

