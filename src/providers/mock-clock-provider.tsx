"use client";

import { createContext, useContext, useEffect, useState, useSyncExternalStore } from "react";

import { CLOCK_TICK_MS, DEFAULT_MOCK_NOW } from "@/data/bookings";
import { parseWallClock } from "@/lib/dates";

const DEFAULT_NOW_MS = parseWallClock({ value: DEFAULT_MOCK_NOW }) ?? 0;

const MockClockContext = createContext<number | null>(null);

// Read once per page load: in-app links drop the query string, but the chosen time should stay.
let pageLoadNowParam: string | null | undefined;

function getNowParam() {
    if (pageLoadNowParam === undefined) {
        pageLoadNowParam = new URLSearchParams(window.location.search).get("now");
    }

    return pageLoadNowParam;
}

function getServerNowParam() {
    return null;
}

function subscribeToNothing() {
    return () => {};
}

// Current mock time as wall-clock milliseconds (see toWallClockMs).
export function useMockNow() {
    const nowMs = useContext(MockClockContext);

    if (nowMs === null) {
        throw new Error("useMockNow must be used inside MockClockProvider.");
    }

    return nowMs;
}

/*
 * There is no real backend, so "now" starts at Mon, Oct 5, 1:45 PM (or at "?now=2026-10-05T15:52"
 * on the first page opened) and moves forward with real time, updating every 30 seconds.
 */
export default function MockClockProvider({ children }: { children: React.ReactNode }) {
    const nowParam = useSyncExternalStore(subscribeToNothing, getNowParam, getServerNowParam);
    const [elapsedMs, setElapsedMs] = useState(0);
    const startNowMs = parseWallClock({ value: nowParam }) ?? DEFAULT_NOW_MS;

    useEffect(() => {
        const startedAt = Date.now();
        const timer = setInterval(() => {
            setElapsedMs(Date.now() - startedAt);
        }, CLOCK_TICK_MS);

        return () => {
            clearInterval(timer);
        };
    }, []);

    return <MockClockContext.Provider value={startNowMs + elapsedMs}>{children}</MockClockContext.Provider>;
}
