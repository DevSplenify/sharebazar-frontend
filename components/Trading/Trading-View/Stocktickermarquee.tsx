"use client";

import React from "react";

interface StockItem {
  symbol: string;
  price: number;
  change: number;
}

interface StockTickerMarqueeProps {
  speed?: number;
  pauseOnHover?: boolean;
  bg?: string;
  innerClassName?: string;
  className?: string;
}

// Internal stock data
const defaultStocks: StockItem[] = [
  { symbol: "BNL", price: 1.29, change: 10.03 },
  { symbol: "KOSM", price: 0.47, change: 6.90 },
  { symbol: "PTC", price: 2.06, change: 4.57 },
  { symbol: "KEL", price: 0.16, change: 2.95 },
  { symbol: "FNEL", price: 0.65, change: 3.10 },
  { symbol: "SEARL", price: 3.32, change: 3.13 },
  { symbol: "WTL", price: 0.00, change: 0.54 },
  { symbol: "TELE", price: -0.03, change: -0.25 },
  { symbol: "PIAHCLA", price: 0.85, change: 1.97 },
  { symbol: "CNERGY", price: 0.13, change: 1.65 },
];

export default function StockTickerMarquee({
  speed = 30,
  pauseOnHover = true,
  bg = "bg-[#e6f7f4]",
  innerClassName = "py-2.5 px-4",
  className = "",
}: StockTickerMarqueeProps) {
  const stocks = defaultStocks;
  const formatChange = (change: number) => {
    const prefix = change >= 0 ? "▲" : "▼";
    return `${prefix}${Math.abs(change).toFixed(2)}%`;
  };

  // Duplicate multiple times for seamless loop on all screen sizes
  const duplicatedStocks = [...stocks, ...stocks, ...stocks, ...stocks];

  return (
    <div className={`w-full overflow-hidden rounded-sm ${bg} ${className}`}>
      <div
        className={`flex whitespace-nowrap will-change-transform ${innerClassName} ${pauseOnHover ? "hover:[animation-play-state:paused]" : ""}`}
        style={{
          animation: `marquee ${speed}s linear infinite`,
        }}
      >
        {duplicatedStocks.map((stock, index) => (
          <div
            key={`${stock.symbol}-${index}`}
            className="inline-flex items-center gap-1 mr-4 shrink-0"
          >
            {/* Stock Symbol */}
            <span className="text-xs font-medium text-[#80868B]">
              {stock.symbol}
            </span>

            {/* Price */}
                <span className="text-xs font-medium text-black">
              {stock.price.toFixed(2)}
            </span>

            {/* Change Percentage */}
            <span
              className={`text-xs font-medium ${
                stock.change >= 0 ? "text-[#00B056]" : "text-[#ED2940]"
              }`}
            >
              {formatChange(stock.change)}
            </span>
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-25%);
          }
        }
      `}</style>
    </div>
  );
}