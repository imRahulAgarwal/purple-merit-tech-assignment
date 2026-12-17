"use client";

import { createContext, useCallback, useContext, useState } from "react";

import {
    BOOKED_CALLS,
    BOOKING_REQUESTS,
    INITIAL_AVAILABILITY,
    type Availability,
    type BookedCall,
    type BookingRequest,
} from "@/data/bookings";
import { saveAvailability } from "@/lib/mock-bookings";

type BookingsContextValue = {
    bookedCalls: BookedCall[];
    requests: BookingRequest[];
    acceptRequest: (options: { requestId: string }) => void;
    declineRequest: (options: { requestId: string }) => void;
    restoreRequest: (options: { request: BookingRequest; index: number }) => void;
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
    const [bookedCalls, setBookedCalls] = useState(BOOKED_CALLS);
    const [requests, setRequests] = useState(BOOKING_REQUESTS);

    const saveAvailabilityDraft = useCallback(async ({ availability }: { availability: Availability }) => {
        const saved = await saveAvailability({ availability });

        setSavedAvailability(saved);
    }, []);

    // The request becomes a booked call, so it shows in Upcoming and Next call by its date.
    const acceptRequest = useCallback(
        ({ requestId }: { requestId: string }) => {
            const request = requests.find((item) => {
                return item.id === requestId;
            });

            if (request === undefined) {
                return;
            }

            const { id, name, date, start, durationMinutes, callType, priceRupees } = request;

            setBookedCalls((calls) => {
                return [...calls, { id, name, date, start, durationMinutes, callType, priceRupees }];
            });
            setRequests((items) => {
                return items.filter((item) => {
                    return item.id !== requestId;
                });
            });
        },
        [requests]
    );

    const declineRequest = useCallback(({ requestId }: { requestId: string }) => {
        setRequests((items) => {
            return items.filter((item) => {
                return item.id !== requestId;
            });
        });
    }, []);

    // Undo for a decline: the card goes back where it was.
    const restoreRequest = useCallback(({ request, index }: { request: BookingRequest; index: number }) => {
        setRequests((items) => {
            return items.toSpliced(index, 0, request);
        });
    }, []);

    return (
        <BookingsContext.Provider
            value={{
                bookedCalls,
                requests,
                acceptRequest,
                declineRequest,
                restoreRequest,
                savedAvailability,
                saveAvailability: saveAvailabilityDraft,
            }}>
            {children}
        </BookingsContext.Provider>
    );
}
