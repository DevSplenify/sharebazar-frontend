"use client";

import React, { useState, useRef, useEffect } from "react";

interface FiltersModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// Range Slider Component with two handles
const RangeSlider = ({
  min,
  max,
  value,
  onChange,
}: {
  min: number;
  max: number;
  value: [number, number];
  onChange: (value: [number, number]) => void;
}) => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState<"min" | "max" | null>(null);

  const getPercentage = (val: number) => ((val - min) / (max - min)) * 100;

  const handleMouseDown = (handle: "min" | "max") => (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(handle);
  };

  const handleTrackClick = (e: React.MouseEvent) => {
    if (!sliderRef.current || isDragging) return;
    
    const rect = sliderRef.current.getBoundingClientRect();
    const percentage = Math.max(
      0,
      Math.min(100, ((e.clientX - rect.left) / rect.width) * 100)
    );
    const clickedValue = min + (percentage / 100) * (max - min);

    // Determine which handle is closer to the click position
    const distanceToMin = Math.abs(clickedValue - value[0]);
    const distanceToMax = Math.abs(clickedValue - value[1]);

    if (distanceToMin < distanceToMax) {
      // Move min handle, but don't let it exceed max
      onChange([Math.min(clickedValue, value[1]), value[1]]);
    } else {
      // Move max handle, but don't let it go below min
      onChange([value[0], Math.max(clickedValue, value[0])]);
    }
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging || !sliderRef.current) return;

      const rect = sliderRef.current.getBoundingClientRect();
      const percentage = Math.max(
        0,
        Math.min(100, ((e.clientX - rect.left) / rect.width) * 100)
      );
      const newValue = min + (percentage / 100) * (max - min);

      if (isDragging === "min") {
        onChange([Math.min(newValue, value[1]), value[1]]);
      } else {
        onChange([value[0], Math.max(newValue, value[0])]);
      }
    };

    const handleMouseUp = () => {
      setIsDragging(null);
    };

    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, min, max, value, onChange]);

  const minPercent = getPercentage(value[0]);
  const maxPercent = getPercentage(value[1]);

  return (
    <div className="relative w-full py-2 mt-4" ref={sliderRef}>
      {/* Track background */}
      <div 
        className="absolute top-1/2 left-0 w-full h-2 bg-gray-200 rounded-full transform -translate-y-1/2 cursor-pointer" 
        onClick={handleTrackClick}
      />
      {/* Active range track */}
      <div
        className="absolute top-1/2 h-2 bg-primary rounded-full transform -translate-y-1/2 pointer-events-none"
        style={{
          left: `${minPercent}%`,
          width: `${maxPercent - minPercent}%`,
        }}
      />
      {/* Min handle - Hollow Diamond shape */}
      <div
        className="absolute cursor-grab active:cursor-grabbing transform -translate-x-1/2 -translate-y-1/2"
        style={{ left: `${minPercent}%`, top: "50%" }}
        onMouseDown={handleMouseDown("min")}
      >
        <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="10.3859" y="0.707042" width="13.5056" height="13.5056" transform="rotate(45.7775 10.3859 0.707042)" fill="white" stroke="#8025EC" />
        </svg>

      </div>
      {/* Max handle - Hollow Diamond shape */}
      <div
        className="absolute cursor-grab active:cursor-grabbing transform -translate-x-1/2 -translate-y-1/2"
        style={{ left: `${maxPercent}%`, top: "50%" }}
        onMouseDown={handleMouseDown("max")}
      >
        <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="10.3859" y="0.707042" width="13.5056" height="13.5056" transform="rotate(45.7775 10.3859 0.707042)" fill="white" stroke="#8025EC" />
        </svg>

      </div>
    </div>
  );
};

export default function FiltersModal({ isOpen, onClose }: FiltersModalProps) {
  const [timeRange, setTimeRange] = useState<string | null>(null);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [pnl30d, setPnl30d] = useState<[number, number]>([0, 4252000]);
  const [roi30d, setRoi30d] = useState<string | null>(null);
  const [mdd30d, setMdd30d] = useState<string | null>(null);
  const [copyTraderPnL, setCopyTraderPnL] = useState<[number, number]>([
    0, 4252000,
  ]);

  const timeRangeOptions = ["7D", "90D", "30D", "180D"];
  const tagOptions = [
    "Top Performer",
    "Money Maker",
    "Most Resilient",
    "Whale Manager",
    "Sold Growth",
    "Low Leverage",
  ];
  const roiOptions = ["> 0%", "> 50%", "> 25%", "> 100%"];
  const mddOptions = ["> 0%", "> 50%", "> 25%", "> 100%"];

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 bg-opacity-70">
      <div className="bg-white rounded-lg w-full max-w-3xl mx-4 shadow-xl max-h-[90vh] overflow-y-auto scrollbar-hide">
        {/* Header */}
        <div className="flex items-center justify-between p-6">
          <h2 className="text-xl font-bold text-gray-900">Filters</h2>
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
        <div className="px-6 space-y-6 pb-6">
          {/* Time Range Section */}
          <div>
            <label className="block text-sm font-base text-black mb-3">
              Time Range
            </label>
            <div className="flex gap-2">
              {timeRangeOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => setTimeRange(option)}
                  className={`flex-1 px-4 py-2.5 rounded-lg border-2 text-sm font-base transition-colors cursor-pointer ${timeRange === option
                    ? "bg-[#f2e9fd] border-primary text-black"
                    : "bg-gray-50 border-gray-300 text-black hover:bg-gray-100"
                    }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {/* Tags Section */}
          <div>
            <label className="block text-sm font-base text-black mb-3">
              Tags
            </label>
            <div className="grid grid-cols-2 gap-2">
              {tagOptions.map((tag) => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`px-4 py-2.5 rounded-lg border-2 text-sm font-base transition-colors cursor-pointer ${selectedTags.includes(tag)
                    ? "bg-[#f2e9fd] border-primary text-black"
                    : "bg-gray-50 border-gray-300 text-black hover:bg-gray-100"
                    }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* 30D PnL Section */}
          <div>
            <label className="block text-sm font-base text-black mb-2">
              30D PnL
            </label>
            <div className="flex items-center gap-2 mb-2">
              <div className="flex-1 border border-gray-300 rounded-lg overflow-hidden bg-[#F8F9FA]">
                <input
                  type="text"
                  value={pnl30d[0]}
                  onChange={(e) =>
                    setPnl30d([Number(e.target.value) || 0, pnl30d[1]])
                  }
                  className="w-full px-4 py-3 text-sm text-gray-900 bg-transparent focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <div className="flex-1 border border-gray-300 rounded-lg overflow-hidden bg-[#F8F9FA]">
                <input
                  type="text"
                  value={pnl30d[1]}
                  onChange={(e) =>
                    setPnl30d([pnl30d[0], Number(e.target.value) || 0])
                  }
                  className="w-full px-4 py-3 text-sm text-gray-900 bg-transparent focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>
            <RangeSlider
              min={0}
              max={4252000}
              value={pnl30d}
              onChange={setPnl30d}
            />
          </div>

          {/* 30 D ROI Section */}
          <div>
            <label className="block text-sm font-base text-black mb-3">
              30 D ROI
            </label>
            <div className="flex gap-2">
              {roiOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => setRoi30d(option)}
                  className={`flex-1 px-4 py-2.5 rounded-lg border-2 text-sm font-base transition-colors cursor-pointer ${roi30d === option
                    ? "bg-[#f2e9fd] border-primary text-black"
                    : "bg-gray-50 border-gray-300 text-black hover:bg-gray-100"
                    }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {/* 30 D MDD Section */}
          <div>
            <label className="block text-sm font-base text-black mb-3">
              30 D MDD
            </label>
            <div className="flex gap-2">
              {mddOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => setMdd30d(option)}
                  className={`flex-1 px-4 py-2.5 rounded-lg border-2 text-sm font-base transition-colors cursor-pointer ${mdd30d === option
                    ? "bg-[#f2e9fd] border-primary text-black"
                    : "bg-gray-50 border-gray-300 text-black hover:bg-gray-100"
                    }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {/* 30 D Copy Trader PnL Section */}
          <div>
            <label className="block text-sm font-base text-black mb-2">
              30 D Copy Trader PnL
            </label>
            <div className="flex items-center gap-2 mb-2">
              <div className="flex-1 border border-gray-300 rounded-lg overflow-hidden bg-[#F8F9FA]">
                <input
                  type="text"
                  value={copyTraderPnL[0]}
                  onChange={(e) =>
                    setCopyTraderPnL([Number(e.target.value) || 0, copyTraderPnL[1]])
                  }
                  className="w-full px-4 py-3 text-sm text-gray-900 bg-transparent focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <div className="flex-1 border border-gray-300 rounded-lg overflow-hidden bg-[#F8F9FA]">
                <input
                  type="text"
                  value={copyTraderPnL[1]}
                  onChange={(e) =>
                    setCopyTraderPnL([copyTraderPnL[0], Number(e.target.value) || 0])
                  }
                  className="w-full px-4 py-3 text-sm text-gray-900 bg-transparent focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>
            <RangeSlider
              min={0}
              max={4252000}
              value={copyTraderPnL}
              onChange={setCopyTraderPnL}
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
              // Handle apply filters logic here
              onClose();
            }}
            className="px-4 py-2.5 bg-primary text-white rounded-full text-sm font-base hover:bg-primary/90 transition-colors cursor-pointer"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
}

