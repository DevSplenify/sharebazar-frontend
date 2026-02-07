"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AIIcon,
  SettingsIcon,
  DashboardIcon,
  PortfolioIcon,
  UsersIcon,
  NotificationIcon,
  ChartIcon,
  CryptoIcon,
  NewsIcon,
  AlertIcon,
  InfoIcon,
} from "@components/Svgs/SideBar/SideBarIcons";
import ExpandedSideBar from "@components/ExpandedSideBar/ExpandedSideBar";  
import { MainLogoIcon } from "./MainLogo";        

// Logo Icon (Bull)


const iconButtons = [
  { id: "ai-chat", icon: AIIcon, href: "/ai-chat" },
  { id: "bazar-podcasts", icon: SettingsIcon, href: "/bazar-podcasts" },
  { id: "trading", icon: DashboardIcon, href: "/trading/platform" },
  { id: "portfolio", icon: PortfolioIcon, href: "/dashboard" },
  { id: "users", icon: UsersIcon, href: "/competitions" },
  { id: "notifications", icon: NotificationIcon, href: "/bazar-announcements" },
  { id: "charts", icon: ChartIcon, href: "/bazar-charts" },
  { id: "crypto", icon: CryptoIcon, href: "/bazar-research" },
  { id: "news", icon: NewsIcon, href: "/bazar-news" },
  { id: "alerts", icon: AlertIcon, href: "/bazar-baatcheet" },
  { id: "info", icon: InfoIcon, href: "/help-support" },
];

export default function SideBar() {
  const [isExpanded, setIsExpanded] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/trading/platform") {
      return pathname === href || pathname.startsWith("/trading/");
    }
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <>
      {/* Icon Strip - Always visible */}
      <div
        onMouseEnter={() => setIsExpanded(true)}
        className="w-16 bg-white border-r-[0.02rem] border-[#dadce0] flex flex-col items-center h-full"
      >
        {/* Logo at top - matches navbar height (h-16 = 64px) */}
        <div className="h-18 w-full flex flex-col items-center justify-center">
          <div className="flex-1 flex items-center justify-center">
            <MainLogoIcon />
          </div>
          <div className="w-full px-3">
            <div className="w-full h-[0.02rem] bg-[#dadce0]" />
          </div>
        </div>

        {/* Icons container */}
        <div className="flex flex-col items-center py-4 gap-2 flex-1">
          {/* First icon (AI Chat) */}
          {iconButtons.slice(0, 1).map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={`w-10 h-10 flex items-center justify-center rounded-xl transition-colors ${isActive(item.href) ? "bg-primary" : "hover:bg-gray-100"
                }`}
            >
              <item.icon active={isActive(item.href)} />
            </Link>
          ))}

          {/* Icons 2-6 */}
          {iconButtons.slice(1, 6).map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={`w-10 h-10 flex items-center justify-center rounded-xl transition-colors ${isActive(item.href) ? "bg-primary" : "hover:bg-gray-100"
                }`}
            >
              <item.icon active={isActive(item.href)} />
            </Link>
          ))}

          {/* Divider */}

          {/* Remaining icons */}
          {iconButtons.slice(6).map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={`w-10 h-10 flex items-center justify-center rounded-xl transition-colors ${isActive(item.href) ? "bg-primary" : "hover:bg-gray-100"
                }`}
            >
              <item.icon active={isActive(item.href)} />
            </Link>
            
          ))}
                    <div className="w-8 h-[0.02rem] bg-[#dadce0] my-2" />

        </div>
        
      </div>

      {/* Expanded Sidebar - Overlay from top */}
      {isExpanded && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40 bg-black/10"
            onMouseEnter={() => setIsExpanded(false)}
            onClick={() => setIsExpanded(false)}
          />

          {/* Expanded Menu */}
          <div
            className="fixed left-0 top-0 h-full z-50 shadow-xl"
            onMouseLeave={() => setIsExpanded(false)}
          >
            <ExpandedSideBar />
          </div>
        </>
      )}
    </>
  );
}
