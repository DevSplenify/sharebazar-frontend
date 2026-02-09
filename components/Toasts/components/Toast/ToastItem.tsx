"use client";

import type { Toast } from "./types";

/* ── Icon SVGs matching the design ───────────────────────────────────────── */

const icons = {
  error: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M6 6l8 8M14 6l-8 8" stroke="white" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  success: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M5 10.5l3.5 3.5L15 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  info: (
    <span className="text-white text-sm font-bold leading-none select-none">i</span>
  ),
  warning: (
    <span className="text-white text-sm font-bold leading-none select-none">!</span>
  ),
};

/* ── Style config per toast type (matches the design screenshot) ─────── */

const config = {
  error: {
    wrapper: "bg-[#FFF0F0] border-l-[#FF3B3B]",
    iconBg: "bg-[#FF3B3B]",
    iconShape: "rounded-full",
  },
  success: {
    wrapper: "bg-[#EAFFF3] border-l-[#06C270]",
    iconBg: "bg-[#06C270]",
    iconShape: "rounded-lg",
  },
  info: {
    wrapper: "bg-white border-l-[#0063F7]",
    iconBg: "bg-[#0063F7]",
    iconShape: "rounded-full",
  },
  warning: {
    wrapper: "bg-[#FFFBE6] border-l-[#FF8800]",
    iconBg: "bg-[#FF3B3B]",
    iconShape: "rounded-full",
  },
};

/* ── Component ───────────────────────────────────────────────────────────── */

interface ToastItemProps {
  toast: Toast;
  onDismiss: (id: string) => void;
}

export function ToastItem({ toast, onDismiss }: ToastItemProps) {
  const c = config[toast.type];

  return (
    <div
      role="alert"
      className={`
        relative flex items-start gap-3 p-4 pr-10
        rounded-2xl border-l-4 shadow-[0_4px_24px_rgba(0,0,0,0.08)]
        ${c.wrapper}
      `}
    >
      {/* Icon */}
      <div
        className={`shrink-0 w-8 h-8 flex items-center justify-center ${c.iconBg} ${c.iconShape}`}
      >
        {icons[toast.type]}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 pt-0.5">
        <p className="font-semibold text-[15px] text-gray-900 leading-tight">
          {toast.title}
        </p>
        {toast.description && (
          <p className="text-sm text-gray-500 mt-0.5 leading-snug">
            {toast.description}
          </p>
        )}

        {/* Action button (e.g. "Try Again") */}
        {toast.action && (
          <button
            type="button"
            onClick={() => {
              toast.action!.onClick();
              onDismiss(toast.id);
            }}
            className="mt-2.5 px-5 py-1.5 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 text-gray-800 font-medium text-sm transition-colors"
          >
            {toast.action.label}
          </button>
        )}
      </div>

      {/* Dismiss button */}
      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        aria-label="Close notification"
        className="absolute top-4 right-4 p-0.5 rounded-md text-gray-400 hover:text-gray-600 transition-colors"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path d="M5 5l8 8M13 5l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
