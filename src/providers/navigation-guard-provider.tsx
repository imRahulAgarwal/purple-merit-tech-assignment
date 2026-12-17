"use client";

import { createContext, useCallback, useContext, useRef } from "react";

type NavigationGuard = (href: string) => boolean;

type NavigationGuardContextValue = {
    setGuard: (guard: NavigationGuard | null) => void;
    // Returns true when the guard stopped the navigation (for example to ask about unsaved changes).
    isNavigationBlocked: (href: string) => boolean;
};

const NavigationGuardContext = createContext<NavigationGuardContextValue | null>(null);

export function useNavigationGuard() {
    const context = useContext(NavigationGuardContext);

    if (context === null) {
        throw new Error("useNavigationGuard must be used inside NavigationGuardProvider.");
    }

    return context;
}

/*
 * Lets a page with unsaved changes stop in-app links (sidebar, back link) and ask first.
 * Closing or reloading the tab is handled by the browser's own beforeunload prompt instead.
 */
export default function NavigationGuardProvider({ children }: { children: React.ReactNode }) {
    const guardRef = useRef<NavigationGuard | null>(null);

    const setGuard = useCallback((guard: NavigationGuard | null) => {
        guardRef.current = guard;
    }, []);

    const isNavigationBlocked = useCallback((href: string) => {
        return guardRef.current?.(href) ?? false;
    }, []);

    return (
        <NavigationGuardContext.Provider value={{ setGuard, isNavigationBlocked }}>
            {children}
        </NavigationGuardContext.Provider>
    );
}
