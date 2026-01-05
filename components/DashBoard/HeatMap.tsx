// TradingViewWidget.jsx
"use client";
import React, { useEffect, useRef, memo } from 'react';

function TradingViewWidget() {
  const container = useRef<HTMLDivElement | null>(null);
  const isMounted = useRef(true);

  useEffect(() => {
    if (!container.current) return;
    
    isMounted.current = true;

    // Clear any existing content to prevent duplicate charts
    container.current.innerHTML = "";

    // Create the widget container
    const widgetContainer = document.createElement("div");
    widgetContainer.className = "tradingview-widget-container__widget";
    container.current.appendChild(widgetContainer);

    // Create and configure the script
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-stock-heatmap.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = `
      {
        "dataSource": "PSXKMIALLSHR",
        "blockSize": "market_cap_basic",
        "blockColor": "change",
        "grouping": "sector",
        "locale": "en",
        "symbolUrl": "",
        "colorTheme": "light",
        "exchanges": [],
        "hasTopBar": false,
        "isDataSetEnabled": false,
        "isZoomEnabled": true,
        "hasSymbolTooltip": true,
        "isMonoSize": false,
        "width": "100%",
        "height": "100%"
      }`;
    
    if (container.current && isMounted.current) {
      container.current.appendChild(script);
    }

    // Cleanup function to prevent duplicate charts
    return () => {
      isMounted.current = false;
      if (container.current) {
        // Use try-catch to safely handle cleanup
        try {
          container.current.innerHTML = "";
        } catch (error) {
          // Ignore errors during cleanup
        }
      }
    };
  }, []);

  return (
    <div className="tradingview-widget-container" ref={container} />
  );
}

export default memo(TradingViewWidget);
