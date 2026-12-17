import { getWeekdayLabel, parseIsoDate } from "@/lib/dates";

// "TODAY" over "5" on a dark box, or "WED" over "7" on a light one.
export default function DateBox({ isoDate, isToday }: { isoDate: string; isToday: boolean }) {
    const boxClassName = isToday ? "bg-ink-strong" : "bg-surface";

    return (
        <span
            className={`flex h-13.5 w-14 shrink-0 flex-col items-center justify-center rounded-control ${boxClassName}`}>
            <span className={`text-micro leading-3 font-medium ${isToday ? "text-on-dark" : "text-faint"}`}>
                {isToday ? "TODAY" : getWeekdayLabel({ isoDate })}
            </span>
            <span className={`mt-0.75 text-lg leading-6 font-semibold ${isToday ? "text-white" : "text-ink-strong"}`}>
                {parseIsoDate({ isoDate }).day}
            </span>
        </span>
    );
}
