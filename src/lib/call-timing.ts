import { JOIN_OPENS_MINUTES_BEFORE, type BookedCall } from "@/data/bookings";
import { toWallClockMs } from "@/lib/dates";

const MS_PER_MINUTE = 60_000;
const MINUTES_PER_HOUR = 60;
const MINUTES_PER_DAY = 24 * MINUTES_PER_HOUR;

/*
 * waiting: more than 10 minutes before the start, Join is not available yet.
 * open: the 10 minutes before the start, Join is available.
 * live: between the start and the end.
 * ended: the call is over, it leaves Upcoming.
 */
export type CallPhase = "waiting" | "open" | "live" | "ended";

export function getCallTiming({ call, nowMs }: { call: BookedCall; nowMs: number }) {
    const startMs = toWallClockMs({ isoDate: call.date, minutes: call.start });
    const endMs = startMs + call.durationMinutes * MS_PER_MINUTE;
    const minutesToStart = Math.ceil((startMs - nowMs) / MS_PER_MINUTE);
    const minutesSinceStart = Math.floor((nowMs - startMs) / MS_PER_MINUTE);

    let phase: CallPhase = "waiting";

    if (nowMs >= endMs) {
        phase = "ended";
    } else if (nowMs >= startMs) {
        phase = "live";
    } else if (minutesToStart <= JOIN_OPENS_MINUTES_BEFORE) {
        phase = "open";
    }

    return { phase, minutesToStart, minutesSinceStart };
}

/**
 * "8 min" under an hour, "2h 15m" under a day, "2d 4h" after that. The design only shows the
 * first two; days keep longer waits short.
 */
export function formatDuration({ minutes }: { minutes: number }) {
    if (minutes < MINUTES_PER_HOUR) {
        return `${minutes} min`;
    }

    if (minutes < MINUTES_PER_DAY) {
        const hours = Math.floor(minutes / MINUTES_PER_HOUR);
        const restMinutes = minutes % MINUTES_PER_HOUR;

        return restMinutes === 0 ? `${hours}h` : `${hours}h ${restMinutes}m`;
    }

    const days = Math.floor(minutes / MINUTES_PER_DAY);
    const restHours = Math.floor((minutes % MINUTES_PER_DAY) / MINUTES_PER_HOUR);

    return restHours === 0 ? `${days}d` : `${days}d ${restHours}h`;
}

// "Started 2 min ago". Right at the start there is nothing to count yet.
export function formatStartedAgo({ minutesSinceStart }: { minutesSinceStart: number }) {
    if (minutesSinceStart < 1) {
        return "Started just now";
    }

    return `Started ${formatDuration({ minutes: minutesSinceStart })} ago`;
}

// Calls that are not over yet, earliest first.
export function getActiveCalls({ calls, nowMs }: { calls: BookedCall[]; nowMs: number }) {
    return calls
        .filter((call) => {
            return getCallTiming({ call, nowMs }).phase !== "ended";
        })
        .toSorted((first, second) => {
            return (
                toWallClockMs({ isoDate: first.date, minutes: first.start }) -
                toWallClockMs({ isoDate: second.date, minutes: second.start })
            );
        });
}

export function getEndMinutes({ call }: { call: BookedCall }) {
    return call.start + call.durationMinutes;
}
