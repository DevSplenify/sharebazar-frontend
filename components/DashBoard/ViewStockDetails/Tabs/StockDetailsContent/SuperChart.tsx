"use client";

import React, { useEffect, useRef, memo } from "react";

interface AdvancedChartProps {
    symbol?: string;
    theme?: "Light" | "Dark";
}

export default memo(function AdvancedTradingViewChart({ 
    symbol = "NASDAQ:AAPL",
    theme = "Light" 
}: AdvancedChartProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        // Clear any existing content to prevent duplicate charts
        containerRef.current.innerHTML = "";

        // Create the widget container
        const widgetContainer = document.createElement("div");
        widgetContainer.className = "tradingview-widget-container__widget";
        containerRef.current.appendChild(widgetContainer);

        // Create and configure the script
        const script = document.createElement("script");
        script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
        script.type = "text/javascript";
        script.async = true;
        script.innerHTML = `
            {
              "allow_symbol_change": true,
              "calendar": false,
              "details": false,
              "hide_side_toolbar": true,
              "hide_top_toolbar": true,
              "hide_legend": false,
              "hide_volume": false,
              "hotlist": false,
              "interval": "D",
              "locale": "en",
              "save_image": true,
              "style": "1",
              "symbol": "NASDAQ:AAPL",
              "theme": "light",
              "timezone": "Etc/UTC",
              "backgroundColor": "#FFFFFF",
              "gridColor": "rgba(242, 242, 242, 0.06)",
              "watchlist": [],
              "withdateranges": false,
              "compareSymbols": [],
              "studies": [],
              "autosize": true
            }`;
        
        if (containerRef.current) {
            containerRef.current.appendChild(script);
        }

        // Cleanup function to prevent duplicate charts
        return () => {
            if (containerRef.current) {
                containerRef.current.innerHTML = "";
            }
        };
    }, []);

    return (
        <div 
            ref={containerRef} 
            className="tradingview-widget-container w-full h-full min-h-[600px]"
        />
    );
});