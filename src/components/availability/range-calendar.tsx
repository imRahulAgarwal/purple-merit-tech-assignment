"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

import { getMonthGrid, isDateInRange, parseIsoDate } from "@/lib/dates";

const WEEKDAY_LABELS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const MONTH_NAMES = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
];

type RangeCalendarProps = {
    today: string;
    startDate: string | null;
    endDate: string | null;
    // Days that are already unavailable. They cannot be picked.
    blockedDates: Set<string>;
    footer: React.ReactNode;
    onPickDate: (isoDate: string) => void;
};

function getDayClassName({
    isoDate,
    today,
    startDate,
    endDate,
    blockedDates,
}: {
    isoDate: string;
    today: string;
    startDate: string | null;
    endDate: string | null;
    blockedDates: Set<string>;
}) {
    if (startDate !== null && endDate !== null) {
        const isStart = isoDate === startDate;
        const isEnd = isoDate === endDate;

        if (isStart || isEnd) {
            const startRadius = isStart ? "rounded-l-md" : "";
            const endRadius = isEnd ? "rounded-r-md" : "";

            return `bg-ink-strong font-semibold text-white ${startRadius} ${endRadius}`;
        }

        if (isDateInRange({ isoDate, startDate, endDate })) {
            return "bg-border font-semibold text-ink-strong";
        }
    }

    if (isoDate < today) {
        return "cursor-not-allowed text-disabled-option";
    }

    if (blockedDates.has(isoDate)) {
        return "cursor-not-allowed text-faint";
    }

    return "cursor-pointer text-ink-strong hover:bg-surface hover:rounded-md";
}

// Month grid for picking a range of days. Weeks start on Monday. Past days cannot be picked.
export default function RangeCalendar({
    today,
    startDate,
    endDate,
    blockedDates,
    footer,
    onPickDate,
}: RangeCalendarProps) {
    const [visibleMonth, setVisibleMonth] = useState(() => {
        const { year, monthIndex } = parseIsoDate({ isoDate: startDate ?? today });

        return { year, monthIndex };
    });
    const cells = getMonthGrid(visibleMonth);

    function moveMonth({ step }: { step: number }) {
        setVisibleMonth((month) => {
            const monthCount = month.year * 12 + month.monthIndex + step;

            return { year: Math.floor(monthCount / 12), monthIndex: monthCount % 12 };
        });
    }

    return (
        <div className="rounded-2xl border border-border-input px-4.25 pt-3.5 pb-3">
            <div className="flex items-center justify-between px-0.75">
                <button
                    type="button"
                    aria-label="Previous month"
                    onClick={() => {
                        moveMonth({ step: -1 });
                    }}
                    className="cursor-pointer text-ink">
                    <ChevronLeft
                        aria-hidden="true"
                        strokeWidth={1.5}
                        className="size-4"
                    />
                </button>
                <p
                    aria-live="polite"
                    className="text-sm font-semibold text-ink-strong">
                    {MONTH_NAMES[visibleMonth.monthIndex]} {visibleMonth.year}
                </p>
                <button
                    type="button"
                    aria-label="Next month"
                    onClick={() => {
                        moveMonth({ step: 1 });
                    }}
                    className="cursor-pointer text-ink">
                    <ChevronRight
                        aria-hidden="true"
                        strokeWidth={1.5}
                        className="size-4"
                    />
                </button>
            </div>
            <div className="mt-2 grid grid-cols-7 text-center text-tiny text-faint">
                {WEEKDAY_LABELS.map((label) => {
                    return <span key={label}>{label}</span>;
                })}
            </div>
            <div className="mt-2.75 grid grid-cols-7 gap-y-1.5">
                {cells.map((isoDate, index) => {
                    if (isoDate === null) {
                        return <span key={`blank-${index}`} />;
                    }

                    const isDisabled = isoDate < today || blockedDates.has(isoDate);

                    return (
                        <button
                            key={isoDate}
                            type="button"
                            disabled={isDisabled}
                            aria-pressed={isoDate === startDate || isoDate === endDate}
                            onClick={() => {
                                onPickDate(isoDate);
                            }}
                            className={`h-9 text-caption ${getDayClassName({ isoDate, today, startDate, endDate, blockedDates })}`}>
                            {parseIsoDate({ isoDate }).day}
                        </button>
                    );
                })}
            </div>
            {footer}
        </div>
    );
}
