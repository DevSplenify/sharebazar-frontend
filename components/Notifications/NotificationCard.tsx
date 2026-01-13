"use client";

import React from "react";

// Bell Icon with purple outline
const BellIcon = () => (
  <svg width="52" height="52" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="26" cy="26" r="26" fill="white" />
    <path d="M26 24.5214C25.59 24.5214 25.25 24.1814 25.25 23.7714V20.4414C25.25 20.0314 25.59 19.6914 26 19.6914C26.41 19.6914 26.75 20.0314 26.75 20.4414V23.7714C26.75 24.1914 26.41 24.5214 26 24.5214Z" fill="#8025EC" />
    <path d="M26.0208 34.3483C23.4408 34.3483 20.8708 33.9383 18.4208 33.1183C17.5108 32.8183 16.8208 32.1683 16.5208 31.3483C16.2208 30.5283 16.3208 29.5883 16.8108 28.7683L18.0808 26.6483C18.3608 26.1783 18.6108 25.2983 18.6108 24.7483V22.6483C18.6108 18.5583 21.9308 15.2383 26.0208 15.2383C30.1108 15.2383 33.4308 18.5583 33.4308 22.6483V24.7483C33.4308 25.2883 33.6808 26.1783 33.9608 26.6483L35.2308 28.7683C35.7008 29.5483 35.7808 30.4783 35.4708 31.3283C35.1608 32.1783 34.4808 32.8283 33.6208 33.1183C31.1708 33.9483 28.6008 34.3483 26.0208 34.3483ZM26.0208 16.7483C22.7608 16.7483 20.1108 19.3983 20.1108 22.6583V24.7583C20.1108 25.5683 19.7908 26.7383 19.3708 27.4283L18.1008 29.5583C17.8408 29.9883 17.7808 30.4483 17.9308 30.8483C18.0808 31.2483 18.4208 31.5483 18.9008 31.7083C23.5008 33.2383 28.5608 33.2383 33.1608 31.7083C33.5908 31.5683 33.9208 31.2483 34.0708 30.8283C34.2308 30.4083 34.1808 29.9483 33.9508 29.5583L32.6808 27.4383C32.2608 26.7483 31.9408 25.5783 31.9408 24.7683V22.6683C31.9308 19.3983 29.2808 16.7483 26.0208 16.7483Z" fill="#8025EC" />
    <path d="M25.9999 36.9003C24.9299 36.9003 23.8799 36.4603 23.1199 35.7003C22.3599 34.9403 21.9199 33.8903 21.9199 32.8203H23.4199C23.4199 33.5003 23.6999 34.1603 24.1799 34.6403C24.6599 35.1203 25.3199 35.4003 25.9999 35.4003C27.4199 35.4003 28.5799 34.2403 28.5799 32.8203H30.0799C30.0799 35.0703 28.2499 36.9003 25.9999 36.9003Z" fill="#8025EC" />
  </svg>

);

// Three-dot menu icon
const MoreOptionsIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7 12C7 13.1046 6.10457 14 5 14C3.89543 14 3 13.1046 3 12C3 10.8954 3.89543 10 5 10C6.10457 10 7 10.8954 7 12Z" fill="#010409" />
    <path d="M14 12C14 13.1046 13.1046 14 12 14C10.8954 14 10 13.1046 10 12C10 10.8954 10.8954 10 12 10C13.1046 10 14 10.8954 14 12Z" fill="#010409" />
    <path d="M21 12C21 13.1046 20.1046 14 19 14C17.8954 14 17 13.1046 17 12C17 10.8954 17.8954 10 19 10C20.1046 10 21 10.8954 21 12Z" fill="#010409" />
  </svg>

);

interface NotificationCardProps {
  message: string;
  timestamp: string;
  highlightedTexts?: Array<{ text: string; color: string }>;
  onMoreClick?: () => void;
}

export default function NotificationCard({
  message,
  timestamp,
  highlightedTexts = [],
  onMoreClick,
}: NotificationCardProps) {
  // Function to render message with highlighted text
  const renderMessage = () => {
    if (highlightedTexts.length === 0) {
      return <span className="text-sm text-gray-900 leading-relaxed">{message}</span>;
    }

    let processedMessage = message;
    const parts: Array<{ text: string; color?: string }> = [];

    // Sort highlighted texts by position in message (first occurrence)
    const sortedHighlights = highlightedTexts
      .map((highlight) => ({
        ...highlight,
        index: processedMessage.indexOf(highlight.text),
      }))
      .filter((h) => h.index !== -1)
      .sort((a, b) => a.index - b.index);

    // Remove overlapping highlights (keep the first one)
    const nonOverlapping: typeof sortedHighlights = [];
    sortedHighlights.forEach((highlight) => {
      const overlaps = nonOverlapping.some(
        (existing) =>
          (highlight.index >= existing.index &&
            highlight.index < existing.index + existing.text.length) ||
          (highlight.index + highlight.text.length > existing.index &&
            highlight.index + highlight.text.length <= existing.index + existing.text.length)
      );
      if (!overlaps) {
        nonOverlapping.push(highlight);
      }
    });

    let lastIndex = 0;
    nonOverlapping.forEach((highlight) => {
      // Add text before highlight
      if (highlight.index > lastIndex) {
        parts.push({ text: processedMessage.substring(lastIndex, highlight.index) });
      }
      // Add highlighted text
      parts.push({ text: highlight.text, color: highlight.color });
      lastIndex = highlight.index + highlight.text.length;
    });

    // Add remaining text
    if (lastIndex < processedMessage.length) {
      parts.push({ text: processedMessage.substring(lastIndex) });
    }

    return (
      <span className="text-sm text-gray-900 leading-relaxed">
        {parts.map((part, index) => (
          <span 
            key={index} 
            className={part.color ? "font-medium" : ""}
            style={part.color ? { color: part.color } : undefined}
          >
            {part.text}
          </span>
        ))}
      </span>
    );
  };

  return (
    <div className="w-full bg-[#f8f9fa] border border-[#E8EAED] rounded-xl p-4 flex items-start gap-3 hover:bg-gray-50 transition-colors">
      {/* Bell Icon */}
      <div className="shrink-0 mt-0.5">
        <BellIcon />
      </div>

      {/* Message and Timestamp */}
      <div className="flex-1 min-w-0">
        <div className="mb-2">{renderMessage()}</div>
        <div className="text-xs font-medium text-[#80868B]">{timestamp}</div>
      </div>

      {/* More Options */}
      <button
        onClick={onMoreClick}
        className="shrink-0 p-1 hover:bg-gray-100 rounded transition-colors cursor-pointer"
      >
        <MoreOptionsIcon />
      </button>
    </div>
  );
}

