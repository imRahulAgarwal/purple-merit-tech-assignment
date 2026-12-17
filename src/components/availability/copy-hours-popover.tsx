"use client";

import { useRef, useState } from "react";

import Button from "@/components/ui/button";
import Checkbox from "@/components/ui/checkbox";
import { WEEK_DAYS, type DayHours, type DayKey } from "@/data/bookings";
import { useDismiss } from "@/hooks/use-dismiss";
import { formatTimeRange } from "@/lib/time-format";
import { hasSameHours } from "@/lib/time-slots";

type CopyHoursPopoverProps = {
    sourceDay: DayKey;
    weeklyHours: Record<DayKey, DayHours>;
    onCopy: (toDays: DayKey[]) => void;
    onClose: () => void;
};

const WEEKEND_DAYS: DayKey[] = ["saturday", "sunday"];

function joinWithAnd({ items }: { items: string[] }) {
    if (items.length <= 1) {
        return items.join("");
    }

    return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

/**
 * Days ticked when the popover opens: days that are on, have different hours, and are the same
 * kind of day as the source (weekday or weekend). If none match, every day that differs is
 * ticked. This matches both designs: Monday ticks Tue–Fri only, Tuesday ticks Saturday.
 */
function getInitialDays({ sourceDay, weeklyHours }: { sourceDay: DayKey; weeklyHours: Record<DayKey, DayHours> }) {
    const isWeekend = WEEKEND_DAYS.includes(sourceDay);
    const differingDays = WEEK_DAYS.filter((day) => {
        const dayHours = weeklyHours[day.key];

        return (
            day.key !== sourceDay &&
            dayHours.isOn &&
            hasSameHours({ first: dayHours, second: weeklyHours[sourceDay] }) === false
        );
    }).map((day) => {
        return day.key;
    });
    const sameKindDays = differingDays.filter((day) => {
        return WEEKEND_DAYS.includes(day) === isWeekend;
    });

    return sameKindDays.length > 0 ? sameKindDays : differingDays;
}

export default function CopyHoursPopover({ sourceDay, weeklyHours, onCopy, onClose }: CopyHoursPopoverProps) {
    const [pickedDays, setPickedDays] = useState(() => {
        return getInitialDays({ sourceDay, weeklyHours });
    });
    const popoverRef = useRef<HTMLDivElement>(null);
    const sourceHours = weeklyHours[sourceDay];
    const sourceLabel = WEEK_DAYS.find((day) => {
        return day.key === sourceDay;
    })?.label;
    const otherDays = WEEK_DAYS.filter((day) => {
        return day.key !== sourceDay;
    });
    const sameHoursDays = otherDays.filter((day) => {
        return hasSameHours({ first: weeklyHours[day.key], second: sourceHours });
    });

    useDismiss({ ref: popoverRef, isOpen: true, onDismiss: onClose });

    function togglePickedDay({ day }: { day: DayKey }) {
        setPickedDays((currentDays) => {
            if (currentDays.includes(day)) {
                return currentDays.filter((pickedDay) => {
                    return pickedDay !== day;
                });
            }

            return [...currentDays, day];
        });
    }

    let copyLabel = `Copy to ${pickedDays.length} days`;

    if (pickedDays.length === 1) {
        copyLabel = `Copy to ${WEEK_DAYS.find((day) => day.key === pickedDays[0])?.label}`;
    }

    return (
        <div
            ref={popoverRef}
            role="dialog"
            aria-label={`Copy ${sourceLabel}’s hours`}
            className="absolute top-full right-0 z-30 mt-10.5 w-69.75 rounded-xl border border-border-input bg-white p-4 shadow-pop">
            <p className="font-heading text-sm leading-5 font-semibold text-ink-strong">
                Copy {sourceLabel}’s hours to
            </p>
            <p className="mt-2 text-xs leading-4 text-muted">
                {sourceHours.slots
                    .map((slot) => {
                        return formatTimeRange(slot);
                    })
                    .join(", ")}
            </p>
            {sameHoursDays.length > 0 ? (
                <p className="mt-3 rounded-lg bg-surface-warm px-2.5 py-2.5 text-xs leading-4 text-ink">
                    {joinWithAnd({
                        items: sameHoursDays.map((day) => {
                            return day.shortLabel;
                        }),
                    })}{" "}
                    already have these hours — nothing to copy there.
                </p>
            ) : null}
            <ul className="mt-1.5">
                {otherDays.map((day) => {
                    const dayHours = weeklyHours[day.key];
                    const hasSame = hasSameHours({ first: dayHours, second: sourceHours });
                    let note = "";

                    if (hasSame) {
                        note = "Same hours";
                    } else if (dayHours.isOn === false) {
                        note = "Turns it on";
                    }

                    return (
                        <li key={day.key}>
                            <label className="flex h-9 cursor-pointer items-center gap-2.75">
                                <Checkbox
                                    checked={hasSame || pickedDays.includes(day.key)}
                                    disabled={hasSame}
                                    label={day.label}
                                    onChange={() => {
                                        togglePickedDay({ day: day.key });
                                    }}
                                />
                                <span className={`flex-1 text-caption ${hasSame ? "text-faint" : "text-ink"}`}>
                                    {day.label}
                                </span>
                                <span className="text-tiny text-faint">{note}</span>
                            </label>
                        </li>
                    );
                })}
            </ul>
            <p className="mt-2 text-tiny leading-4 text-faint">Replaces the hours on the days you pick.</p>
            <div className="mt-3 flex justify-end gap-2">
                <Button
                    variant="secondary"
                    size="custom"
                    onClick={onClose}
                    className="h-8.75 rounded-control px-3.75 text-sm">
                    Cancel
                </Button>
                <Button
                    size="custom"
                    disabled={pickedDays.length === 0}
                    onClick={() => {
                        onCopy(pickedDays);
                    }}
                    className="h-8.25 rounded-lg px-4 text-sm">
                    {copyLabel}
                </Button>
            </div>
        </div>
    );
}
