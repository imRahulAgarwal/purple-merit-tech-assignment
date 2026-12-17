import { Plus } from "lucide-react";

import Checkbox from "@/components/ui/checkbox";
import type { DayHours } from "@/data/bookings";
import { formatTimeRange } from "@/lib/time-format";

type DayRowProps = {
    label: string;
    dayHours: DayHours;
    onToggle: () => void;
};

// One weekday in the "Weekly hours" card: checkbox, name, time chips, "+" and "Copy".
export default function DayRow({ label, dayHours, onToggle }: DayRowProps) {
    return (
        <li className="flex min-h-14.5 items-center border-b border-border py-3 last:border-b-0">
            <Checkbox
                checked={dayHours.isOn}
                label={label}
                onChange={onToggle}
            />
            <span
                className={`ml-4.25 w-28.75 shrink-0 text-sm ${dayHours.isOn ? "font-semibold text-ink-strong" : "text-faint"}`}>
                {label}
            </span>
            <div className="flex flex-1 flex-wrap items-center gap-2">
                {dayHours.isOn ? (
                    <>
                        {dayHours.slots.map((slot) => {
                            return (
                                <span
                                    key={`${slot.start}-${slot.end}`}
                                    className="flex h-8.25 items-center rounded-lg border border-border-warm px-4 text-sm font-medium text-ink-strong">
                                    {formatTimeRange(slot)}
                                </span>
                            );
                        })}
                        <button
                            type="button"
                            aria-label={`Add hours on ${label}`}
                            className="flex size-7.5 cursor-pointer items-center justify-center rounded-lg border border-border text-ink">
                            <Plus
                                aria-hidden="true"
                                strokeWidth={2}
                                className="size-3.5"
                            />
                        </button>
                    </>
                ) : (
                    <span className="text-sm text-faint">Unavailable</span>
                )}
            </div>
            <button
                type="button"
                className="ml-4 cursor-pointer text-caption font-medium text-faint">
                Copy
            </button>
        </li>
    );
}
