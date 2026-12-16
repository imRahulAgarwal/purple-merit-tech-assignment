"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { TOAST_DURATION_MS } from "@/data/auth";

type ToastContextValue = {
    showToast: (options: { message: string }) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast() {
    const context = useContext(ToastContext);

    if (context === null) {
        throw new Error("useToast must be used inside ToastProvider.");
    }

    return context;
}

// The toast is not in the designs. It uses the design's dark button colour and the Geist font.
export default function ToastProvider({ children }: { children: React.ReactNode }) {
    const [message, setMessage] = useState<string | null>(null);
    const toastRef = useRef<HTMLDivElement>(null);
    const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const showToast = useCallback(({ message: nextMessage }: { message: string }) => {
        setMessage(nextMessage);

        if (hideTimerRef.current !== null) {
            clearTimeout(hideTimerRef.current);
        }

        hideTimerRef.current = setTimeout(() => {
            setMessage(null);
        }, TOAST_DURATION_MS);
    }, []);

    // A popover joins the browser's top layer, so the toast shows above an open <dialog>.
    // Re-showing it moves it to the top of that layer.
    useEffect(() => {
        const toast = toastRef.current;

        if (toast === null) {
            return;
        }

        if (toast.matches(":popover-open")) {
            toast.hidePopover();
        }

        if (message !== null) {
            toast.showPopover();
        }
    }, [message]);

    useEffect(() => {
        return () => {
            if (hideTimerRef.current !== null) {
                clearTimeout(hideTimerRef.current);
            }
        };
    }, []);

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}
            <div
                ref={toastRef}
                popover="manual"
                role="status"
                aria-live="polite"
                className="inset-auto bottom-6 left-1/2 m-0 -translate-x-1/2 rounded-lg border-0 bg-ink-strong px-4 py-3 font-geist text-sm text-white shadow-[0_8px_24px_rgba(24,23,29,0.18)]">
                {message}
            </div>
        </ToastContext.Provider>
    );
}
