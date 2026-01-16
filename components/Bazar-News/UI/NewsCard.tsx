"use client";

import React from "react";
import { useRouter } from "next/navigation";

export interface NewsCardProps {
  /** Main title/heading of the card */
  title: string;
  /** Subtitle or secondary text below title */
  subtitle?: string;
  /** Image URL for the article/topic */
  image: string;
  /** Alt text for the image */
  imageAlt?: string;
  /** Article content/title text */
  content: string;
  /** Custom icon component (SVG or React node) */
  icon?: React.ReactNode;
  /** Variant type: 'article' uses default icon, 'topic' uses hashtag icon, 'custom' uses provided icon */
  variant?: "article" | "topic" | "custom";
  /** Callback when menu button is clicked */
  onMenuClick?: () => void;
  /** Whether to show the menu button */
  showMenu?: boolean;
  /** Additional className for the card container */
  className?: string;
  /** Additional className for the content text */
  contentClassName?: string;
  /** Image size (default: 20 = w-20 h-20) */
  imageSize?: number;
}

/**
 * Reusable NewsCard component for displaying news articles or topic cards
 * 
 * @example
 * ```tsx
 * // Article variant
 * <NewsCard
 *   title="News Article"
 *   subtitle="Technology"
 *   image="/article.jpg"
 *   content="Article title here..."
 *   variant="article"
 * />
 * 
 * // Topic variant
 * <NewsCard
 *   title="AltcoinAnalysis"
 *   subtitle="1K Posts"
 *   image="/topic.jpg"
 *   content="Topic description..."
 *   variant="topic"
 * />
 * ```
 */
export default function NewsCard({
  title,
  subtitle,
  image,
  imageAlt,
  content,
  icon,
  variant = "article",
  onMenuClick,
  showMenu = true,
  className = "",
  contentClassName = "",
  imageSize = 20,
}: NewsCardProps) {
  const router = useRouter();

  // Handle card click - navigate to article details
  const handleCardClick = () => {
    router.push("/bazar-news/article-details");
  };

  // Handle menu button click - prevent card navigation
  const handleMenuButtonClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card onClick from firing
    if (onMenuClick) {
      onMenuClick();
    }
  };
  // Default article icon (SVG)
  const defaultArticleIcon = (
    <svg width="52" height="52" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="26" cy="26" r="26" fill="#F8F9FA" />
      <path d="M22.668 34.988L23.964 30.128H19.44L20.076 27.74H24.612L25.44 24.584H20.916L21.564 22.22H26.076L27.288 17.72H29.748L28.536 22.22H31.836L33.048 17.72H35.508L34.296 22.22H38.82L38.196 24.584H33.66L32.808 27.74H37.332L36.708 30.128H32.172L30.876 34.988H28.428L29.712 30.128H26.412L25.116 34.988H22.668ZM27.06 27.74H30.348L31.2 24.584H27.9L27.06 27.74Z" fill="#8025EC" />
    </svg>
  );

  // Default topic icon (hashtag in circle)
  const defaultTopicIcon = (
    <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center shrink-0">
      <span className="text-purple-700 font-bold text-sm">#</span>
    </div>
  );

  // Menu button icon (three dots)
  const menuIcon = variant === "article" ? (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M7 12C7 13.1046 6.10457 14 5 14C3.89543 14 3 13.1046 3 12C3 10.8954 3.89543 10 5 10C6.10457 10 7 10.8954 7 12Z" fill="#010409" />
      <path d="M14 12C14 13.1046 13.1046 14 12 14C10.8954 14 10 13.1046 10 12C10 10.8954 10.8954 10 12 10C13.1046 10 14 10.8954 14 12Z" fill="#010409" />
      <path d="M21 12C21 13.1046 20.1046 14 19 14C17.8954 14 17 13.1046 17 12C17 10.8954 17.8954 10 19 10C20.1046 10 21 10.8954 21 12Z" fill="#010409" />
    </svg>
  ) : (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 10.8333C10.4602 10.8333 10.8333 10.4602 10.8333 10C10.8333 9.53976 10.4602 9.16667 10 9.16667C9.53976 9.16667 9.16667 9.53976 9.16667 10C9.16667 10.4602 9.53976 10.8333 10 10.8333Z" fill="#010409" />
      <path d="M10 5.83333C10.4602 5.83333 10.8333 5.46024 10.8333 5C10.8333 4.53976 10.4602 4.16667 10 4.16667C9.53976 4.16667 9.16667 4.53976 9.16667 5C9.16667 5.46024 9.53976 5.83333 10 5.83333Z" fill="#010409" />
      <path d="M10 15.8333C10.4602 15.8333 10.8333 15.4602 10.8333 15C10.8333 14.5398 10.4602 14.1667 10 14.1667C9.53976 14.1667 9.16667 14.5398 9.16667 15C9.16667 15.4602 9.53976 15.8333 10 15.8333Z" fill="#010409" />
    </svg>
  );

  // Determine which icon to use
  const getIcon = () => {
    if (icon) return icon;
    if (variant === "topic") return defaultTopicIcon;
    return defaultArticleIcon;
  };

  // Determine subtitle text size based on variant
  const subtitleClassName = variant === "topic" 
    ? "text-xs text-gray-500" 
    : "text-sm text-[#80868B]";

  return (
    <div 
      className={`bg-white border border-gray-200 rounded-2xl p-4 flex flex-col cursor-pointer  ${className}`}
      onClick={handleCardClick}
    >
      {/* Card Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          {getIcon()}
          <div>
            <p className="text-sm font-bold text-gray-900">
              {variant === "article" ? "#" : ""}{title}
            </p>
            {subtitle && (
              <p className={subtitleClassName}>{subtitle}</p>
            )}
          </div>
        </div>
        {showMenu && (
          <button 
            onClick={handleMenuButtonClick}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Menu options"
          >
            {menuIcon}
          </button>
        )}
      </div>

      {/* Article Content */}
      <div className="flex gap-3">
        <div 
          className="w-20 h-20 rounded-lg overflow-hidden shrink-0"
          style={imageSize !== 20 ? { width: `${imageSize * 0.25}rem`, height: `${imageSize * 0.25}rem` } : undefined}
        >
          <img
            src={image}
            alt={imageAlt || content}
            className="w-full h-full object-cover"
          />
        </div>
        <p className={`text-sm text-gray-700 flex-1 line-clamp-3 ${contentClassName}`}>
          {content}
        </p>
      </div>
    </div>
  );
}

