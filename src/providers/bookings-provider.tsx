"use client";

import { createContext, useCallback, useContext, useState } from "react";

import { INITIAL_AVAILABILITY, type Availability } from "@/data/bookings";
import { saveAvailability } from "@/lib/mock-bookings";

type BookingsContextValue = {
    savedAvailability: Availability;
    saveAvailability: (options: { availability: Availability }) => Promise<void>;
};

const BookingsContext = createContext<BookingsContextValue | null>(null);

export function useBookings() {
    const context = useContext(BookingsContext);

    if (context === null) {
        throw new Error("useBookings must be used inside BookingsProvider.");
    }

    return context;
}

/*
 * Holds the bookings data for every dashboard page. It lives in the dashboard layout, so saved
 * availability survives moving between pages. A full reload starts again from the mock data.
 */
export default function BookingsProvider({ children }: { children: React.ReactNode }) {
    const [savedAvailability, setSavedAvailability] = useState(INITIAL_AVAILABILITY);

    const saveAvailabilityDraft = useCallback(async ({ availability }: { availability: Availability }) => {
        const saved = await saveAvailability({ availability });

        setSavedAvailability(saved);
    }, []);

    return (
        <BookingsContext.Provider value={{ savedAvailability, saveAvailability: saveAvailabilityDraft }}>
            {children}
        </BookingsContext.Provider>
    );
}
