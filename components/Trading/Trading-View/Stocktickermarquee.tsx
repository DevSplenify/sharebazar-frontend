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
  speed = 20,
  pauseOnHover = true,
  bg = "bg-[#e6f7f4]",
  innerClassName = "py-2.5 px-4",
  className = "",
}: StockTickerMarqueeProps) {
  const formatChange = (change: number) => {
    const prefix = change >= 0 ? "▲" : "▼";
    return `${prefix}${Math.abs(change).toFixed(2)}%`;
  };

  const Track = () => (
    <div className={`flex shrink-0 items-center ${innerClassName}`}>
      {defaultStocks.map((stock, index) => (
        <div
          key={`${stock.symbol}-${index}`}
          className="inline-flex items-center gap-1 mr-8 shrink-0"
        >
          <span className="text-xs font-medium text-[#80868B]">{stock.symbol}</span>
          <span className="text-xs font-medium text-black">{stock.price.toFixed(2)}</span>
          <span className={`text-xs font-medium ${stock.change >= 0 ? "text-[#00B056]" : "text-[#ED2940]"}`}>
            {formatChange(stock.change)}
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <div className={`w-full overflow-hidden rounded-sm ${bg} ${className}`}>
      <div
        className={`flex w-max ${pauseOnHover ? "hover:[animation-play-state:paused]" : ""}`}
        style={{ animation: `ticker ${speed}s linear infinite` }}
      >
        <Track />
        <Track />
      </div>

      <style jsx>{`
        @keyframes ticker {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
