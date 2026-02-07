"use client";

import { useState } from "react";
import { SphereIcon } from "@components/Svgs/Ai-Svg/AiChatIcons";

interface SearchAnnouncementsModalProps {
  isOpen: boolean;
  onClose: () => void;
  inline?: boolean; // For inline usage in layouts
  placeholder?: string; // Custom placeholder text
  noFooterBackground?: boolean; // Remove footer background when true
}

const suggestedPrompts = [
  "Tell me about recent HBL stock News",
  "HBL's latest quarterly earnings announcements using AI tools.",
  "Explore AI insights on market trends affecting HBL stocks."
];

export default function SearchAnnouncementsModal({
  isOpen,
  onClose,
  inline = false,
  placeholder = "Search Through AI",
  noFooterBackground = false
}: SearchAnnouncementsModalProps) {
  const [inputValue, setInputValue] = useState("");

  // For inline mode, render even without isOpen. For modal mode, allow null for empty state.
  if (!inline && !isOpen) return null;
  if (inline && !isOpen) return null;

  const handlePromptClick = (prompt: string) => {
    setInputValue(prompt);
  };

  const handleSearch = () => {
    if (!inputValue.trim()) return;
    // Handle search logic here
    console.log("Searching for:", inputValue);
  };

  // Container classes: inline vs fixed modal
  const containerClasses = inline
    ? "w-full h-full bg-white rounded-lg flex flex-col border border-gray-200 overflow-hidden font-sans"
    : "fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[60] bg-white rounded-lg w-full max-w-xl h-[550px] flex flex-col shadow-2xl border border-gray-200 overflow-hidden animate-in fade-in zoom-in-95 duration-300 font-sans";

  return (
    <>
      {/* Backdrop - only show in modal mode */}
      {!inline && (
        <div
          className="fixed inset-0 bg-black/50 z-[59] animate-in fade-in duration-300"
          onClick={onClose}
        />
      )}

      {/* Modal Container */}
      <div className={containerClasses}>
        {/* Header - same as BazaarAIChatModal */}
        <div className="flex items-center justify-between px-4 py-4 bg-[#f1f3f4] border-b border-gray-100   shrink-0 ">
          <div className="flex items-center gap-2">
            <div className="relative shrink-0">
              <SphereIcon width={40} height={40} />
              {/* Active indicator: green dot with off-white ring at top-left */}
              <span
                className="absolute top-1.5 left-1.5 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-3 h-3 rounded-full border border-white bg-white "
                aria-hidden
              >
                <span className="w-2 h-2 rounded-full bg-[#83BF6E]" />
              </span>
            </div>
            <span className="font-semibold text-gray-900">Bazaar AI</span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center hover:bg-gray-200 rounded-full transition-colors"
          >
            {/* Three Dots Icon */}
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="40" height="40" rx="20" fill="#F8F9FA" />
              <path d="M16 20C16 21.1046 15.1046 22 14 22C12.8954 22 12 21.1046 12 20C12 18.8954 12.8954 18 14 18C15.1046 18 16 18.8954 16 20Z" fill="#010409" />
              <path d="M22 20C22 21.1046 21.1046 22 20 22C18.8954 22 18 21.1046 18 20C18 18.8954 18.8954 18 20 18C21.1046 18 22 18.8954 22 20Z" fill="#010409" />
              <path d="M28 20C28 21.1046 27.1046 22 26 22C24.8954 22 24 21.1046 24 20C24 18.8954 24.8954 18 26 18C27.1046 18 28 18.8954 28 20Z" fill="#010409" />
            </svg>
          </button>
        </div>

        {/* Body - Prompt Suggestions */}
        <div className="flex-1 overflow-y-auto bg-white p-4 flex flex-col gap-4 custom-scrollbar">
          <div className="text-sm font-medium text-[#80868B]">Ask Prompts like:</div>
          <div className="flex flex-col gap-3">
            {suggestedPrompts.map((prompt, index) => (
              <button
                key={index}
                onClick={() => handlePromptClick(prompt)}
                className="text-left px-4 py-2 border border-[#E8EAED] bg-gray-100 hover:bg-gray-200 rounded-full text-xs font-base text-gray-900 transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        {/* Footer Input - same as BazaarAIChatModal */}
        <div className={`px-4 pt-2 pb-4 ${noFooterBackground ? "" : "bg-white"} shrink-0`}>
          <div className={`bg-[#F1F3F4] rounded-md pl-4 pr-0 flex items-center gap-2 ${inline ? "pr-1 py-1" : "rounded-r-2xl"}`}>
            <input
              type="text"
              placeholder={placeholder}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className="flex-1 bg-transparent border-none outline-none text-xs placeholder:text-gray-400 text-[#000000] h-8"
            />
            <button
              onClick={handleSearch}
              className={`px-3 h-8 bg-primary text-white ${inline ? "rounded-md" : "rounded-lg"} flex items-center justify-center text-xs font-medium hover:bg-primary/90 transition-colors`}
            >
              Search
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

