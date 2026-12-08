"use client";

import { useEffect } from "react";
import { X, CheckCircle, AlertCircle, Info } from "lucide-react";
import { useToast } from "@/hooks/useToast";
import { cn } from "@/lib/utils";

export function ToastContainer() {
  const { toasts, dismissToast } = useToast();

  useEffect(() => {
    if (toasts.length > 0) {
      const timer = setTimeout(() => {
        dismissToast(toasts[0].id);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toasts, dismissToast]);

  if (toasts.length === 0) return null;

  const icons = {
    success: <CheckCircle className="h-5 w-5" aria-hidden="true" />,
    error: <AlertCircle className="h-5 w-5" aria-hidden="true" />,
    info: <Info className="h-5 w-5" aria-hidden="true" />,
  };

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-200 flex flex-col gap-2 pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            "toast pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg min-w-[280px] max-w-[90vw]",
            toast.type === "success" && "bg-green-700",
            toast.type === "error" && "bg-red-600",
            toast.type === "info" && "bg-charcoal-950"
          )}
          role="alert"
          aria-live="polite"
        >
          {icons[toast.type]}
          <p className="text-sm font-medium text-cream-50 flex-1">{toast.message}</p>
          <button
            onClick={() => dismissToast(toast.id)}
            className="text-cream-300 hover:text-cream-50 transition-colors p-1"
            aria-label="Dismiss notification"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  );
}