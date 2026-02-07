"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import { BotCardData } from "./types";
import FeatureBadge from "./FeatureBadge";
import Dropdown from "./Dropdown";
import {
  CNERGYIcon,
  BOPIcon,
  WTLIcon,
  HASCOLIcon,
  PRLIcon,
  PAELIcon,
} from "@components/Svgs/StockName/StockName";

interface DeployBotModalProps {
  bot: BotCardData;
  isOpen: boolean;
  onClose: () => void;
}

export default function DeployBotModal({ bot, isOpen, onClose }: DeployBotModalProps) {
  const [deploymentMode, setDeploymentMode] = useState<"portfolio" | "singleStock">("singleStock");
  const [selectedStock, setSelectedStock] = useState("cnergy");
  const [maxExposure, setMaxExposure] = useState("285");
  const [targetAsset, setTargetAsset] = useState("full-portfolio");

  const stockOptions = [
    { value: "cnergy", label: "Cnergyico PK Limited", icon: <CNERGYIcon /> },
    { value: "bop", label: "BOP", icon: <BOPIcon /> },
    { value: "wtl", label: "WTL", icon: <WTLIcon /> },
    { value: "hascol", label: "HASCOL", icon: <HASCOLIcon /> },
    { value: "prl", label: "PRL", icon: <PRLIcon /> },
    { value: "pael", label: "PAEL", icon: <PAELIcon /> },
  ];

  const targetAssetOptions = [
    { value: "full-portfolio", label: "Full Portfolio" },
    { value: "partial-portfolio", label: "Partial Portfolio" },
    { value: "specific-stocks", label: "Specific Stocks" },
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 bg-opacity-70">
      <div className="bg-white rounded-lg w-full max-w-3xl mx-4 shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 ">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-bold text-gray-900">Deploy {bot.title}</h2>
            <FeatureBadge label={bot.badgeLabel} color={bot.badgeColor} />
          </div>
          <button
            onClick={onClose}
            className="p-1 cursor-pointer hover:bg-gray-100 rounded-full transition-colors"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 22.75C6.07 22.75 1.25 17.93 1.25 12C1.25 6.07 6.07 1.25 12 1.25C17.93 1.25 22.75 6.07 22.75 12C22.75 17.93 17.93 22.75 12 22.75ZM12 2.75C6.9 2.75 2.75 6.9 2.75 12C2.75 17.1 6.9 21.25 12 21.25C17.1 21.25 21.25 17.1 21.25 12C21.25 6.9 17.1 2.75 12 2.75Z" fill="#010409" />
              <path d="M9.16937 15.5804C8.97937 15.5804 8.78938 15.5104 8.63938 15.3604C8.34938 15.0704 8.34938 14.5904 8.63938 14.3004L14.2994 8.64035C14.5894 8.35035 15.0694 8.35035 15.3594 8.64035C15.6494 8.93035 15.6494 9.41035 15.3594 9.70035L9.69937 15.3604C9.55937 15.5104 9.35937 15.5804 9.16937 15.5804Z" fill="#010409" />
              <path d="M14.8294 15.5804C14.6394 15.5804 14.4494 15.5104 14.2994 15.3604L8.63938 9.70035C8.34938 9.41035 8.34938 8.93035 8.63938 8.64035C8.92937 8.35035 9.40937 8.35035 9.69937 8.64035L15.3594 14.3004C15.6494 14.5904 15.6494 15.0704 15.3594 15.3604C15.2094 15.5104 15.0194 15.5804 14.8294 15.5804Z" fill="#010409" />
            </svg>

          </button>
        </div>

        {/* Content */}
        <div className="px-6 space-y-6">
          {/* Deployment Mode */}
          <div>
            <label className="block text-sm font-base text-black mb-3">
              Deployment Mode
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => setDeploymentMode("portfolio")}
                className={`flex-1 px-4 py-2.5 rounded-lg border-2 text-sm font-base transition-colors cursor-pointer ${deploymentMode === "portfolio"
                    ? "bg-[#e6f7f4] border-primary text-black"
                    : "bg-gray-50 border-gray-300 text-black hover:bg-gray-100"
                  }`}
              >
                Portfolio
              </button>
              <button
                onClick={() => setDeploymentMode("singleStock")}
                className={`flex-1 px-4 py-2.5 rounded-lg border-2 text-sm font-base transition-colors cursor-pointer ${deploymentMode === "singleStock"
                    ? "bg-[#e6f7f4] border-primary text-black"
                    : "bg-gray-50 border-gray-300 text-black hover:bg-gray-100"
                  }`}
              >
                Single Stock
              </button>
            </div>
          </div>

          {/* Bazaar Stock Symbol */}
          <div>
            <label className="block text-sm font-base text-black mb-2">
              Bazaar Stock Symbol
            </label>
            <Dropdown
              options={stockOptions}
              value={selectedStock}
              onChange={setSelectedStock}
              searchable={true}
            />
          </div>

          {/* Max Exposure Per Stock */}
          <div>
            <label className="block text-sm font-base text-gray-700 mb-2">
              <span className="text-black">Max Exposure Per Stock </span> <span className="text-[#9AA0A6]">(% of Portfolio)</span>
            </label>
            <input
              type="text"
              value={maxExposure}
              onChange={(e) => setMaxExposure(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          {/* Target Asset */}
          <div>
            <label className="block text-sm font-base text-black mb-2">
              Target Asset
            </label>
            <Dropdown
              options={targetAssetOptions}
              value={targetAsset}
              onChange={setTargetAsset}
              searchable={false}
            />
            <p className="text-sm text-[#9AA0A6] leading-relaxed pt-2">
              The bot will not allocate more than this percentage of your portfolio to any single bazaar stock in this demo
            </p>
          </div>

          {/* Explanatory Text */}

        </div>

        {/* Footer Buttons */}
        <div className="flex gap-3 justify-end px-6 pb-4 pt-3">
          <button
            onClick={onClose}
            className="px-4 py-2.5 border-2 border-gray-300 rounded-full text-sm font-base text-gray-900 bg-white hover:bg-gray-50 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              // Handle deploy logic here
              onClose();
            }}
            className="px-4 py-2.5 bg-primary text-white rounded-full text-sm font-base hover:bg-primary/90 transition-colors cursor-pointer"
          >
            Deploy Bot
          </button>
        </div>
      </div>
    </div>
  );
}

