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
