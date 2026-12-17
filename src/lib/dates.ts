// Date helpers for ISO dates (yyyy-mm-dd). Dates are read as calendar days, so time zones never shift them.

const MONTH_SHORT_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function parseIsoDate({ isoDate }: { isoDate: string }) {
    const [year, month, day] = isoDate.split("-").map(Number);

    return { year, monthIndex: month - 1, day };
}

export function getMonthShortName({ monthIndex }: { monthIndex: number }) {
    return MONTH_SHORT_NAMES[monthIndex];
}

/**
 * Short label for an unavailable range in the card's date box: "OCT" over "15–18".
 * A one-day range shows a single number; a range that crosses months shows "OCT" over "30–2".
 */
export function getRangeDateBox({ startDate, endDate }: { startDate: string; endDate: string }) {
    const start = parseIsoDate({ isoDate: startDate });
    const end = parseIsoDate({ isoDate: endDate });
    const month = getMonthShortName({ monthIndex: start.monthIndex }).toUpperCase();

    if (startDate === endDate) {
        return { month, days: String(start.day) };
    }

    return { month, days: `${start.day}–${end.day}` };
}

const WEEKDAY_SHORT_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MS_PER_DAY = 24 * 60 * 60 * 1000;

function toUtcDate({ isoDate }: { isoDate: string }) {
    const { year, monthIndex, day } = parseIsoDate({ isoDate });

    return new Date(Date.UTC(year, monthIndex, day));
}

export function toIsoDate({ year, monthIndex, day }: { year: number; monthIndex: number; day: number }) {
    return new Date(Date.UTC(year, monthIndex, day)).toISOString().slice(0, 10);
}

export function addDays({ isoDate, days }: { isoDate: string; days: number }) {
    return new Date(toUtcDate({ isoDate }).getTime() + days * MS_PER_DAY).toISOString().slice(0, 10);
}

// Number of days from the first date to the second, both counted (Oct 20 → Oct 22 is 3).
export function countDaysInclusive({ startDate, endDate }: { startDate: string; endDate: string }) {
    return (
        Math.round(
            (toUtcDate({ isoDate: endDate }).getTime() - toUtcDate({ isoDate: startDate }).getTime()) / MS_PER_DAY
        ) + 1
    );
}

export function isDateInRange({
    isoDate,
    startDate,
    endDate,
}: {
    isoDate: string;
    startDate: string;
    endDate: string;
}) {
    return isoDate >= startDate && isoDate <= endDate;
}

// "Tue, Oct 20"
export function formatShortDate({ isoDate }: { isoDate: string }) {
    const date = toUtcDate({ isoDate });

    return `${WEEKDAY_SHORT_NAMES[date.getUTCDay()]}, ${getMonthShortName({ monthIndex: date.getUTCMonth() })} ${date.getUTCDate()}`;
}

/**
 * Day cells for a month grid that starts on Monday. Empty cells before the 1st are null, so
 * the 1st lands under its weekday.
 */
export function getMonthGrid({ year, monthIndex }: { year: number; monthIndex: number }) {
    const firstWeekday = new Date(Date.UTC(year, monthIndex, 1)).getUTCDay();
    const leadingBlanks = (firstWeekday + 6) % 7;
    const dayCount = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
    const cells: (string | null)[] = Array.from({ length: leadingBlanks }, () => {
        return null;
    });

    for (let day = 1; day <= dayCount; day += 1) {
        cells.push(toIsoDate({ year, monthIndex, day }));
    }

    return cells;
}

const MS_PER_MINUTE = 60_000;
const MOCK_NOW_PATTERN = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;

/**
 * Wall-clock time as milliseconds, read back with UTC getters. The app shows one time zone and has
 * no server, so storing wall-clock time this way avoids the browser's own zone shifting it.
 */
export function toWallClockMs({ isoDate, minutes }: { isoDate: string; minutes: number }) {
    return toUtcDate({ isoDate }).getTime() + minutes * MS_PER_MINUTE;
}

// Reads "2026-10-05T15:52". Returns null for anything else.
export function parseWallClock({ value }: { value: string | null }) {
    if (value === null || MOCK_NOW_PATTERN.test(value) === false) {
        return null;
    }

    const [isoDate, time] = value.split("T");
    const [hours, minutes] = time.split(":").map(Number);
    const wallClockMs = toWallClockMs({ isoDate, minutes: hours * 60 + minutes });

    return Number.isNaN(wallClockMs) ? null : wallClockMs;
}

export function getWallClockParts({ wallClockMs }: { wallClockMs: number }) {
    return {
        isoDate: new Date(wallClockMs).toISOString().slice(0, 10),
        minutes: Math.floor((wallClockMs % MS_PER_DAY) / MS_PER_MINUTE),
    };
}

// "WED", for the date box on Upcoming rows.
export function getWeekdayLabel({ isoDate }: { isoDate: string }) {
    return WEEKDAY_SHORT_NAMES[toUtcDate({ isoDate }).getUTCDay()].toUpperCase();
}

// Monday of the week the date is in.
export function getWeekStart({ isoDate }: { isoDate: string }) {
    const mondayOffset = (toUtcDate({ isoDate }).getUTCDay() + 6) % 7;

    return addDays({ isoDate, days: -mondayOffset });
}
