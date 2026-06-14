import React, { createContext, useContext, useState, useCallback } from "react";
import { ToastMessage } from "../types";
import { CheckCircle, AlertTriangle, Info, X, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ToastContextType {
  toasts: ToastMessage[];
  showToast: (message: string, type?: ToastMessage["type"], duration?: number) => void;
  removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message: string, type: ToastMessage["type"] = "success", duration = 4000) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type, duration }]);

    setTimeout(() => {
      removeToast(id);
    }, duration);
  }, [removeToast]);

  return (
    <ToastContext.Provider value={{ toasts, showToast, removeToast }}>
      {children}
      <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 max-w-sm w-full pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.2 } }}
              className="pointer-events-auto w-full bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl shadow-lg p-4 flex items-start gap-3 overflow-hidden font-sans relative"
              id={`toast-${toast.id}`}
            >
              <div className="flex-shrink-0 mt-0.5">
                {toast.type === "success" && (
                  <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-500" />
                )}
                {toast.type === "error" && (
                  <AlertCircle className="w-5 h-5 text-rose-600 dark:text-rose-500" />
                )}
                {toast.type === "warning" && (
                  <AlertTriangle className="w-5 h-5 text-amber-500" />
                )}
                {toast.type === "info" && (
                  <Info className="w-5 h-5 text-indigo-500" />
                )}
              </div>
              <div className="flex-grow">
                <span className="text-sm font-medium text-slate-900 dark:text-zinc-100 block">
                  {toast.message}
                </span>
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="flex-shrink-0 text-slate-400 hover:text-slate-600 dark:hover:text-zinc-200 transition-colors p-0.5 rounded-full hover:bg-slate-100 dark:hover:bg-zinc-800"
                aria-label="Dismiss notification"
              >
                <X className="w-4 h-4" />
              </button>
              {/* Progress timer bar */}
              <motion.div
                initial={{ width: "100%" }}
                animate={{ width: "0%" }}
                transition={{ duration: (toast.duration || 4000) / 1000, ease: "linear" }}
                className={`absolute bottom-0 left-0 h-1 ${
                  toast.type === "success" ? "bg-emerald-500" :
                  toast.type === "error" ? "bg-rose-500" :
                  toast.type === "warning" ? "bg-amber-500" : "bg-indigo-500"
                }`}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
};
