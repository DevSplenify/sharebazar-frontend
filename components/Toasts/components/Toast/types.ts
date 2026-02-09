export type ToastType = "error" | "success" | "info" | "warning";

export interface ToastAction {
  label: string;
  onClick: () => void;
}

export interface Toast {
  id: string;
  type: ToastType;
  title: string;
  description: string;
  action?: ToastAction;
  duration?: number;
}

export interface ToastOptions {
  title: string;
  description: string;
  action?: ToastAction;
  /** Auto-dismiss duration in ms. Defaults to 5000. Set 0 to disable. */
  duration?: number;
}
