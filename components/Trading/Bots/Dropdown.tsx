"use client";

import React, { useState, useRef, useEffect } from "react";

interface DropdownOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
}

interface DropdownProps {
  options: DropdownOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  searchable?: boolean;
}

// Search Icon Component
const SearchIcon = () => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M5.35742 0C6.78758 7.25504e-05 8.13391 0.557034 9.14453 1.56934C10.1552 2.58184 10.7139 3.92528 10.7139 5.35742C10.7138 6.55364 10.3249 7.69086 9.60547 8.62109L14.2432 13.2588C14.2567 13.2724 14.2671 13.2889 14.2744 13.3066C14.2817 13.3243 14.2861 13.3432 14.2861 13.3623C14.2861 13.3815 14.2818 13.4012 14.2744 13.4189C14.2671 13.4364 14.2565 13.4524 14.2432 13.4658L13.4639 14.2432C13.4504 14.2565 13.4345 14.2671 13.417 14.2744C13.3992 14.2818 13.3796 14.2861 13.3604 14.2861C13.3412 14.2861 13.3223 14.2817 13.3047 14.2744C13.2869 14.2671 13.2704 14.2568 13.2568 14.2432L8.62012 9.60742C7.68983 10.3252 6.55375 10.7138 5.35742 10.7139C3.92528 10.7139 2.58005 10.157 1.56934 9.14453C0.558819 8.13391 7.27828e-05 6.78758 0 5.35742C0 3.92528 0.556836 2.58005 1.56934 1.56934C2.58005 0.558622 3.92706 0 5.35742 0ZM5.35742 1.35742C4.28957 1.35742 3.28546 1.77296 2.52832 2.52832C1.77296 3.28368 1.35742 4.28957 1.35742 5.35742C1.35749 6.42508 1.77316 7.42849 2.52832 8.18555C3.28546 8.9409 4.28957 9.35742 5.35742 9.35742C6.42517 9.35735 7.42847 8.94084 8.18555 8.18555C8.94084 7.43026 9.35735 6.42518 9.35742 5.35742C9.35742 4.28957 8.9409 3.28546 8.18555 2.52832C7.43028 1.77138 6.42508 1.35749 5.35742 1.35742Z"
      fill="#010409"
    />
  </svg>
);

export default function Dropdown({
  options,
  value,
  onChange,
  placeholder,
  className = "",
  searchable = true,
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [openUpward, setOpenUpward] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);

  // Filter options based on search query
  const filteredOptions = searchable
    ? options.filter((option) =>
        option.label.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : options;

  // Calculate if dropdown should open upward
  const checkPosition = () => {
    if (!buttonRef.current || !menuRef.current) return;

    const buttonRect = buttonRef.current.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const spaceBelow = viewportHeight - buttonRect.bottom;
    const spaceAbove = buttonRect.top;
    const estimatedMenuHeight = 240; // Approximate height of dropdown menu

    // Open upward if there's not enough space below but enough space above
    setOpenUpward(spaceBelow < estimatedMenuHeight && spaceAbove > spaceBelow);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchQuery("");
      }
    };

    if (isOpen) {
      checkPosition();
      document.addEventListener("mousedown", handleClickOutside);
      // Focus search input when dropdown opens
      if (searchable && searchInputRef.current) {
        setTimeout(() => searchInputRef.current?.focus(), 0);
      }
    }

    // Recalculate position on scroll or resize
    const handleResize = () => {
      if (isOpen) {
        checkPosition();
      }
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleResize, true);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleResize, true);
    };
  }, [isOpen, searchable]);

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center gap-3 px-4 py-3 h-[44px] border-2 border-gray-300 rounded-lg bg-[#f8f9fa] hover:border-gray-400 transition-colors"
      >
        {selectedOption?.icon && (
          <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0">
            {selectedOption.icon}
          </div>
        )}
        <span className="flex-1 text-sm text-gray-900 text-left">
          {selectedOption?.label || placeholder}
        </span>
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`text-gray-400 transition-transform ${
            isOpen && openUpward ? "rotate-180" : ""
          }`}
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

      {isOpen && (
        <div
          ref={menuRef}
          className={`absolute z-10 w-full bg-white border border-gray-300 rounded-lg shadow-lg overflow-hidden ${
            openUpward ? "bottom-full mb-1" : "top-full mt-1"
          }`}
        >
          {/* Search Bar */}
          {searchable && (
            <div className="p-3 border-b border-gray-200 rounded-t-lg">
              <div className="flex items-center bg-white border border-[#dadce0] rounded-full px-4">
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  className="flex-1 outline-none py-1 text-sm bg-transparent text-[#80868B] placeholder:text-black"
                />
                <div className="self-stretch w-px bg-gray-200 mx-3" />
                <SearchIcon />
              </div>
            </div>
          )}

          {/* Options List */}
          <div className="max-h-60 overflow-y-auto custom-scrollbar overflow-x-hidden">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                    setSearchQuery("");
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-50 transition-colors ${
                    value === option.value ? "bg-gray-50" : ""
                  }`}
                >
                  {option.icon && (
                    <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0">
                      {option.icon}
                    </div>
                  )}
                  <span className="flex-1 text-sm text-gray-900">{option.label}</span>
                  {value === option.value && (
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
              ))
            ) : (
              <div className="px-4 py-3 text-sm text-gray-500 text-center">
                No options found
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

