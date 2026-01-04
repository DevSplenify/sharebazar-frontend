"use client";

import React, { useState, useRef, useEffect } from "react";
import Dropdown from "./Dropdown";
import FeatureBadge from "./FeatureBadge";
import { botCardsData } from "./botCardsData";

interface AddNewBotModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AddNewBotModal({ isOpen, onClose }: AddNewBotModalProps) {
  const [botName, setBotName] = useState("");
  const [selectedStrategy, setSelectedStrategy] = useState(
    botCardsData[0]?.title.toLowerCase().replace(/\s+/g, "-") || ""
  );
  const [targetAsset, setTargetAsset] = useState("full-portfolio");
  const [isStrategyOpen, setIsStrategyOpen] = useState(false);
  const strategyRef = useRef<HTMLDivElement>(null);

  // Create strategy options from botCardsData
  const strategyOptions = botCardsData.map((bot) => ({
    value: bot.title.toLowerCase().replace(/\s+/g, "-"),
    label: bot.title,
    badge: { label: bot.badgeLabel, color: bot.badgeColor },
  }));

  const targetAssetOptions = [
    { value: "full-portfolio", label: "Full Portfolio" },
    { value: "partial-portfolio", label: "Partial Portfolio" },
    { value: "specific-stocks", label: "Specific Stocks" },
  ];

  const selectedStrategyData = botCardsData.find(
    (bot) => bot.title.toLowerCase().replace(/\s+/g, "-") === selectedStrategy
  );

  // Handle click outside for strategy dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (strategyRef.current && !strategyRef.current.contains(event.target as Node)) {
        setIsStrategyOpen(false);
      }
    };

    if (isStrategyOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isStrategyOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 bg-opacity-70">
      <div className="bg-white rounded-lg w-full max-w-3xl mx-4 shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 ">
          <h2 className="text-xl font-bold text-gray-900">Deploy New Bot</h2>
          <button
            onClick={onClose}
            className="p-1 cursor-pointer hover:bg-gray-100 rounded-full transition-colors"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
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
          {/* Bot Name */}
          <div>
            <label className="block text-sm font-base text-black mb-2">Bot Name</label>
            <input
              type="text"
              placeholder="e.g, KSE Alpha"
              value={botName}
              onChange={(e) => setBotName(e.target.value)}
              className="w-full px-4 py-3 h-[44px] border-2 border-gray-300 rounded-lg bg-[#f8f9fa] text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          {/* Strategy */}
          <div>
            <label className="block text-sm font-base text-black mb-2">Strategy</label>
            <div className="relative" ref={strategyRef}>
              <button
                type="button"
                onClick={() => setIsStrategyOpen(!isStrategyOpen)}
                className="w-full flex items-center gap-3 px-4 py-3 h-[44px] border-2 border-gray-300 rounded-lg bg-[#f8f9fa] hover:border-gray-400 transition-colors cursor-pointer"
              >
                <span className="flex-1 text-sm text-gray-900 text-left">
                  {selectedStrategyData?.title || "Select Strategy"}
                </span>
                {selectedStrategyData && (
                  <FeatureBadge
                    label={selectedStrategyData.badgeLabel}
                    color={selectedStrategyData.badgeColor}
                  />
                )}
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className={`text-gray-400 transition-transform ${isStrategyOpen ? "rotate-180" : ""}`}
                >
                  <path
                    d="M5 7.5L10 12.5L15 7.5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              {/* Dropdown menu for strategy */}
              {isStrategyOpen && (
                <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg overflow-hidden">
                  <div className="max-h-60 overflow-y-auto custom-scrollbar overflow-x-hidden">
                    {strategyOptions.map((option) => {
                      const strategyData = botCardsData.find(
                        (bot) => bot.title.toLowerCase().replace(/\s+/g, "-") === option.value
                      );
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => {
                            setSelectedStrategy(option.value);
                            setIsStrategyOpen(false);
                          }}
                          className={`w-full flex items-center justify-between gap-3 px-4 py-3 text-left hover:bg-gray-50 transition-colors ${
                            selectedStrategy === option.value ? "bg-gray-50" : ""
                          }`}
                        >
                          <span className="flex-1 text-sm text-gray-900">{option.label}</span>
                          {strategyData && (
                            <FeatureBadge
                              label={strategyData.badgeLabel}
                              color={strategyData.badgeColor}
                            />
                          )}
                          {selectedStrategy === option.value && (
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 16 16"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              className="text-primary"
                            >
                              <path
                                d="M13.3333 4L6 11.3333L2.66667 8"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Target Asset */}
          <div>
            <label className="block text-sm font-base text-black mb-2">Target Asset</label>
            <Dropdown
              options={targetAssetOptions}
              value={targetAsset}
              onChange={setTargetAsset}
              searchable={false}
            />
          </div>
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

