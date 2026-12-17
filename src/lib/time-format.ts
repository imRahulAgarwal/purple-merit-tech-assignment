// Formats times the way the design writes them: "10:00 AM – 1:00 PM", "3:00 – 6:00 PM".

const MINUTES_PER_HOUR = 60;
const NOON = 12 * MINUTES_PER_HOUR;

function getPeriod({ minutes }: { minutes: number }) {
    return minutes % (24 * MINUTES_PER_HOUR) < NOON ? "AM" : "PM";
}

function formatClock({ minutes }: { minutes: number }) {
    const hours24 = Math.floor(minutes / MINUTES_PER_HOUR) % 24;
    const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
    const minutePart = String(minutes % MINUTES_PER_HOUR).padStart(2, "0");

    return `${hours12}:${minutePart}`;
}

export function formatTime({ minutes }: { minutes: number }) {
    return `${formatClock({ minutes })} ${getPeriod({ minutes })}`;
}

/**
 * Joins two times with an en dash. When both ends share AM or PM, the first one drops it
 * ("3:00 – 6:00 PM"); otherwise both keep it ("10:00 AM – 1:00 PM").
 */
export function formatTimeRange({ start, end }: { start: number; end: number }) {
    if (getPeriod({ minutes: start }) === getPeriod({ minutes: end })) {
        return `${formatClock({ minutes: start })} – ${formatTime({ minutes: end })}`;
    }

    return `${formatTime({ minutes: start })} – ${formatTime({ minutes: end })}`;
}
