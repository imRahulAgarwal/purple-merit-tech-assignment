import { Plus } from "lucide-react";

import Checkbox from "@/components/ui/checkbox";
import type { DayHours } from "@/data/bookings";
import { formatTimeRange } from "@/lib/time-format";

type DayRowProps = {
    label: string;
    dayHours: DayHours;
    isCopyOpen: boolean;
    // The slot editor for this day, shown on a second line under the chips.
    editor: React.ReactNode;
    copyPopover: React.ReactNode;
    onToggle: () => void;
    onEditSlot: (slotIndex: number) => void;
    onAddSlot: () => void;
    onOpenCopy: () => void;
};

// One weekday in the "Weekly hours" card: checkbox, name, time chips, "+" and "Copy".
export default function DayRow({
    label,
    dayHours,
    isCopyOpen,
    editor,
    copyPopover,
    onToggle,
    onEditSlot,
    onAddSlot,
    onOpenCopy,
}: DayRowProps) {
    const isEditing = editor !== null;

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
            <div className="flex flex-1 flex-col gap-2">
                {dayHours.isOn ? (
                    <div className="flex flex-wrap items-center gap-2">
                        {dayHours.slots.map((slot, slotIndex) => {
                            return (
                                <button
                                    key={`${slot.start}-${slot.end}`}
                                    type="button"
                                    aria-label={`Edit ${formatTimeRange(slot)} on ${label}`}
                                    onClick={() => {
                                        onEditSlot(slotIndex);
                                    }}
                                    className="flex h-8.25 cursor-pointer items-center rounded-lg border border-border-warm px-4 text-caption font-medium text-ink-strong">
                                    {formatTimeRange(slot)}
                                </button>
                            );
                        })}
                        {isEditing ? null : (
                            <button
                                type="button"
                                aria-label={`Add hours on ${label}`}
                                onClick={onAddSlot}
                                className="flex size-7.5 cursor-pointer items-center justify-center rounded-lg border border-border text-ink">
                                <Plus
                                    aria-hidden="true"
                                    strokeWidth={2}
                                    className="size-3.5"
                                />
                            </button>
                        )}
                    </div>
                ) : (
                    <span className="text-sm text-faint">Unavailable</span>
                )}
                {editor}
            </div>
            <div className="relative ml-4">
                <button
                    type="button"
                    aria-expanded={isCopyOpen}
                    onClick={onOpenCopy}
                    className={`cursor-pointer text-caption ${isCopyOpen ? "font-semibold text-ink-strong" : "font-medium text-faint"}`}>
                    Copy
                </button>
                {copyPopover}
            </div>
        </li>
    );
}
