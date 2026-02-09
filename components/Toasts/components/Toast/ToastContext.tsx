"use client";

import { createContext, useCallback, useContext, useState, useMemo, useRef, useEffect, ReactNode } from "react";
import type { Toast, ToastType, ToastOptions } from "./types";
import { ToastContainer } from "./ToastContainer";

const DEFAULT_DURATION = 5000;

interface ToastContextValue {
  toasts: Toast[];
  addToast: (type: ToastType, options: ToastOptions) => string;
  removeToast: (id: string) => void;
  error: (options: ToastOptions) => string;
  success: (options: ToastOptions) => string;
  info: (options: ToastOptions) => string;
  warning: (options: ToastOptions) => string;
}

const ToastContext = createContext<ToastContextValue | null>(null);

let counter = 0;
function generateId() {
  return `toast-${++counter}`;
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const timers = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  const removeToast = useCallback((id: string) => {
    const timer = timers.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timers.current.delete(id);
    }
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (type: ToastType, options: ToastOptions): string => {
      const id = generateId();
      const duration = options.duration ?? DEFAULT_DURATION;
      const toast: Toast = { id, type, duration, ...options };
      setToasts((prev) => [...prev, toast]);

      if (duration > 0) {
        const timer = setTimeout(() => {
          timers.current.delete(id);
          setToasts((prev) => prev.filter((t) => t.id !== id));
        }, duration);
        timers.current.set(id, timer);
      }

      return id;
    },
    []
  );

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      timers.current.forEach((timer) => clearTimeout(timer));
      timers.current.clear();
    };
  }, []);

  const error = useCallback((options: ToastOptions) => addToast("error", options), [addToast]);
  const success = useCallback((options: ToastOptions) => addToast("success", options), [addToast]);
  const info = useCallback((options: ToastOptions) => addToast("info", options), [addToast]);
  const warning = useCallback((options: ToastOptions) => addToast("warning", options), [addToast]);

  const value = useMemo(
    () => ({ toasts, addToast, removeToast, error, success, info, warning }),
    [toasts, addToast, removeToast, error, success, info, warning]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastContainer />
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}
