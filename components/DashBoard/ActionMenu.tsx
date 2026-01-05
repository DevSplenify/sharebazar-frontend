"use client";

import React, { useEffect, useRef, useState } from "react";

// Right Arrow Icon
const RightArrowIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M12.0253 15.6829C11.8669 15.6829 11.7086 15.6246 11.5836 15.4996C11.3419 15.2579 11.3419 14.8579 11.5836 14.6163L16.2003 9.99961L11.5836 5.38294C11.3419 5.14128 11.3419 4.74128 11.5836 4.49961C11.8253 4.25794 12.2253 4.25794 12.4669 4.49961L17.5253 9.55794C17.7669 9.79961 17.7669 10.1996 17.5253 10.4413L12.4669 15.4996C12.3419 15.6246 12.1836 15.6829 12.0253 15.6829Z" fill="#010409"/>
  <path d="M16.941 10.625H2.91602C2.57435 10.625 2.29102 10.3417 2.29102 10C2.29102 9.65833 2.57435 9.375 2.91602 9.375H16.941C17.2827 9.375 17.566 9.65833 17.566 10C17.566 10.3417 17.2827 10.625 16.941 10.625Z" fill="#010409"/>
  </svg>
  
);

interface ActionMenuProps {
  isOpen: boolean;
  onClose: () => void;
  position: { top: number; left: number };
  onAddToWatchlist?: () => void;
}

export default function ActionMenu({ isOpen, onClose, position, onAddToWatchlist }: ActionMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);
  const [maxHeight, setMaxHeight] = useState<number>(300);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      // Calculate max height based on viewport
      const viewportHeight = window.innerHeight;
      const calculatedMaxHeight = viewportHeight - position.top - 16;
      setMaxHeight(Math.max(100, calculatedMaxHeight));
      
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose, position.top]);

  if (!isOpen) return null;

  const menuItems = [
    { 
      label: "Add to Watchlist", 
      icon: <RightArrowIcon />, 
      isPurple: false,
      onClick: () => {
        onClose();
        onAddToWatchlist?.();
      }
    },
    { label: "View on supermap", icon: <RightArrowIcon />, isPurple: false, onClick: onClose },
    { label: "Ask Bazaar AI", icon: <RightArrowIcon />, isPurple: true, onClick: onClose },
  ];

  return (
    <div
      ref={menuRef}
      className="fixed bg-white border border-gray-200 rounded-lg shadow-lg z-[9999] min-w-[250px] max-w-[250px] overflow-hidden"
      style={{
        top: `${Math.max(8, position.top)}px`,
        left: `${Math.max(8, position.left)}px`,
        maxHeight: `${maxHeight}px`,
      }}
    >
      {menuItems.map((item, index) => (
        <div key={index}>
          <button
            className="w-full flex items-center justify-between px-4 py-3 text-left text-sm hover:bg-gray-50 transition-colors cursor-pointer"
            onClick={item.onClick}
          >
            <span className={item.isPurple ? "text-primary font-medium text-xs" : "text-gray-900 text-xs"}>
              {item.label}
            </span>
            {item.icon}
          </button>
          {index < menuItems.length - 1 && (
            <div className="h-px bg-gray-200 mx-0" />
          )}
        </div>
      ))}
    </div>
  );
}

