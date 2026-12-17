"use client";

import { CalendarDays, TriangleAlert, X } from "lucide-react";
import { useState } from "react";

import RangeCalendar from "@/components/availability/range-calendar";
import Button from "@/components/ui/button";
import Modal from "@/components/ui/modal";
import { BOOKED_CALLS, MOCK_TODAY, type UnavailableRange } from "@/data/bookings";
import { addDays, countDaysInclusive, formatShortDate, isDateInRange } from "@/lib/dates";
import { formatTime } from "@/lib/time-format";

type UnavailableDaysModalProps = {
    isOpen: boolean;
    existingRanges: UnavailableRange[];
    onAdd: (range: UnavailableRange) => void;
    onClose: () => void;
};

type PickedRange = {
    startDate: string | null;
    endDate: string | null;
};

const EMPTY_RANGE: PickedRange = { startDate: null, endDate: null };

function getBlockedDates({ ranges }: { ranges: UnavailableRange[] }) {
    const blockedDates = new Set<string>();

    for (const range of ranges) {
        let isoDate = range.startDate;

        while (isoDate <= range.endDate) {
            blockedDates.add(isoDate);
            isoDate = addDays({ isoDate, days: 1 });
        }
    }

    return blockedDates;
}

/**
 * First click picks the start, the second the end (the two swap if the end is earlier), a third
 * starts again. A range cannot run across days that are already unavailable: it stops the day
 * before them.
 */
function pickRangeDate({
    picked,
    isoDate,
    blockedDates,
}: {
    picked: PickedRange;
    isoDate: string;
    blockedDates: Set<string>;
}): PickedRange {
    if (picked.startDate === null || picked.startDate !== picked.endDate) {
        return { startDate: isoDate, endDate: isoDate };
    }

    const startDate = isoDate < picked.startDate ? isoDate : picked.startDate;
    let endDate = startDate;

    while (endDate < (isoDate < picked.startDate ? picked.startDate : isoDate)) {
        const nextDate = addDays({ isoDate: endDate, days: 1 });

        if (blockedDates.has(nextDate)) {
            break;
        }

        endDate = nextDate;
    }

    return { startDate, endDate };
}

function getSummary({ startDate, endDate }: { startDate: string; endDate: string }) {
    const dayCount = countDaysInclusive({ startDate, endDate });
    const dayLabel = dayCount === 1 ? "1 day" : `${dayCount} days`;

    if (startDate === endDate) {
        return `${formatShortDate({ isoDate: startDate })} · ${dayLabel} unavailable`;
    }

    return `${formatShortDate({ isoDate: startDate })} – ${formatShortDate({ isoDate: endDate })} · ${dayLabel} unavailable`;
}

function getRangeHint({ ranges }: { ranges: UnavailableRange[] }) {
    return ranges.map((range) => {
        const startLabel = formatShortDate({ isoDate: range.startDate }).split(", ")[1];
        const endDay = Number(range.endDate.slice(8));
        const datesLabel = range.startDate === range.endDate ? startLabel : `${startLabel}–${endDay}`;
        const note = range.note === "" ? "" : ` (${range.note})`;

        return `${datesLabel} is already unavailable${note}`;
    });
}

export default function UnavailableDaysModal({ isOpen, existingRanges, onAdd, onClose }: UnavailableDaysModalProps) {
    const [picked, setPicked] = useState(EMPTY_RANGE);
    const [note, setNote] = useState("");
    const blockedDates = getBlockedDates({ ranges: existingRanges });
    const { startDate, endDate } = picked;
    const callsInRange =
        startDate === null || endDate === null
            ? []
            : BOOKED_CALLS.filter((call) => {
                  return isDateInRange({ isoDate: call.date, startDate, endDate });
              });

    function closeModal() {
        setPicked(EMPTY_RANGE);
        setNote("");
        onClose();
    }

    function addRange() {
        if (startDate === null || endDate === null) {
            return;
        }

        onAdd({ id: `${startDate}-${endDate}`, startDate, endDate, note: note.trim() });
        closeModal();
    }

    return (
        <Modal
            isOpen={isOpen}
            onClose={closeModal}
            labelledBy="unavailable-days-title"
            panelClassName="relative mt-15 mb-10 w-140 px-7 pt-7 pb-6.75">
            <button
                type="button"
                aria-label="Close"
                onClick={closeModal}
                className="absolute top-7 right-7 cursor-pointer text-ink">
                <X
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="size-5"
                />
            </button>
            <h2
                id="unavailable-days-title"
                className="font-heading text-xl leading-7 font-semibold text-ink-strong">
                Add unavailable days
            </h2>
            <p className="text-caption leading-5 text-muted">
                Pick the days you’re not available. No one can book you on these days.
            </p>
            <div className="mt-4.5">
                <RangeCalendar
                    today={MOCK_TODAY}
                    startDate={startDate}
                    endDate={endDate}
                    blockedDates={blockedDates}
                    onPickDate={(isoDate) => {
                        setPicked(pickRangeDate({ picked, isoDate, blockedDates }));
                    }}
                    footer={getRangeHint({ ranges: existingRanges }).map((hint) => {
                        return (
                            <p
                                key={hint}
                                className="mt-2 px-2.25 text-tiny leading-4 text-faint">
                                {hint}
                            </p>
                        );
                    })}
                />
            </div>
            {startDate !== null && endDate !== null ? (
                <p className="mt-4.5 flex h-9.25 items-center gap-2.5 rounded-lg bg-surface-warm px-3.5 text-caption font-semibold text-ink-strong">
                    <CalendarDays
                        aria-hidden="true"
                        strokeWidth={1.5}
                        className="size-4"
                    />
                    {getSummary({ startDate, endDate })}
                </p>
            ) : null}
            <label
                htmlFor="unavailable-note"
                className="mt-4.5 block text-xs font-semibold text-ink">
                Note for yourself (optional)
            </label>
            <input
                id="unavailable-note"
                type="text"
                value={note}
                maxLength={60}
                placeholder="e.g. Travelling"
                onChange={(event) => {
                    setNote(event.target.value);
                }}
                className="mt-2 h-10 w-full rounded-lg border border-border-input px-3.5 text-sm text-ink-strong outline-none placeholder:text-disabled-text focus:border-ink-strong"
            />
            {callsInRange.length > 0 ? (
                <div className="mt-3.25 rounded-xl bg-warning-bg p-4">
                    <p className="flex items-center gap-2.5 text-caption font-semibold text-warning">
                        <TriangleAlert
                            aria-hidden="true"
                            strokeWidth={1.5}
                            className="size-4"
                        />
                        {callsInRange.length === 1
                            ? "1 booked call falls on these days"
                            : `${callsInRange.length} booked calls fall on these days`}
                    </p>
                    <ul className="mt-2 flex flex-col gap-2">
                        {callsInRange.map((call) => {
                            return (
                                <li
                                    key={call.id}
                                    className="flex items-baseline gap-2.5">
                                    <span className="text-caption font-semibold text-ink-strong">{call.name}</span>
                                    <span className="text-xs text-muted">
                                        {formatShortDate({ isoDate: call.date })} ·{" "}
                                        {formatTime({ minutes: call.start })} ·{" "}
                                        {call.callType === "video" ? "Video" : "Voice"}
                                    </span>
                                </li>
                            );
                        })}
                    </ul>
                    <p className="mt-2.5 text-caption leading-4.75 text-warning">
                        These calls stay booked. If you can’t make one, cancel it from Upcoming — they’ll get your
                        booking link to pick another time.
                    </p>
                </div>
            ) : null}
            <div className="mt-4.5 flex justify-end gap-2.5">
                <Button
                    variant="secondary"
                    size="custom"
                    onClick={closeModal}
                    className="h-10.5 rounded-control px-4.5 text-sm">
                    Cancel
                </Button>
                <Button
                    size="custom"
                    disabled={startDate === null}
                    onClick={addRange}
                    className="h-10 rounded-lg px-4.5 text-sm">
                    Add unavailable days
                </Button>
            </div>
        </Modal>
    );
}
