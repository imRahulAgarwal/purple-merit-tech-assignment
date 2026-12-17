"use client";

import { Check, Trash2, X } from "lucide-react";
import { useRef, useState } from "react";

import SelectMenu from "@/components/ui/select-menu";
import type { TimeSlot } from "@/data/bookings";
import { useDismiss } from "@/hooks/use-dismiss";
import { getEndOptions, getStartOptions, getValidEnd } from "@/lib/time-slots";

type SlotEditorProps = {
    dayLabel: string;
    initialSlot: TimeSlot;
    otherSlots: TimeSlot[];
    canRemove: boolean;
    onSave: (slot: TimeSlot) => void;
    onRemove: () => void;
    onCancel: () => void;
};

const TIME_SELECT_CLASS_NAME =
    "h-8 gap-2 rounded-lg border border-border-input bg-white px-2.75 text-caption font-medium text-ink-strong aria-expanded:border-medium aria-expanded:border-ink-strong aria-expanded:px-slot-chip-open";

/*
 * Start and end selects for one slot, opened from "+" or from a time chip. The start list
 * opens straight away, as in the design. Times that clash with the day's other slots are
 * greyed out with "In use". Removing a slot is not in the design; it only shows when editing.
 */
export default function SlotEditor({
    dayLabel,
    initialSlot,
    otherSlots,
    canRemove,
    onSave,
    onRemove,
    onCancel,
}: SlotEditorProps) {
    const [slot, setSlot] = useState(initialSlot);
    const editorRef = useRef<HTMLDivElement>(null);

    useDismiss({ ref: editorRef, isOpen: true, onDismiss: onCancel });

    const timesFooter = (
        <p className="border-t border-border px-2.5 py-2 text-xs leading-4 text-faint">
            Times already in your hours are greyed out.
        </p>
    );

    return (
        <div
            ref={editorRef}
            role="group"
            aria-label={`Edit hours on ${dayLabel}`}
            className="flex w-fit items-center gap-2 rounded-control bg-surface-warm p-1.25">
            <SelectMenu
                label="Start time"
                value={slot.start}
                options={getStartOptions({ otherSlots })}
                onChange={(start) => {
                    setSlot({ start, end: getValidEnd({ start, end: slot.end, otherSlots }) });
                }}
                triggerClassName={TIME_SELECT_CLASS_NAME}
                footer={timesFooter}
                isInitiallyOpen
            />
            <span className="text-faint">–</span>
            <SelectMenu
                label="End time"
                value={slot.end}
                options={getEndOptions({ start: slot.start, otherSlots })}
                onChange={(end) => {
                    setSlot({ ...slot, end });
                }}
                triggerClassName={TIME_SELECT_CLASS_NAME}
                footer={timesFooter}
            />
            <button
                type="button"
                aria-label="Save hours"
                onClick={() => {
                    onSave(slot);
                }}
                className="ml-1.5 flex size-7 cursor-pointer items-center justify-center rounded-md bg-ink-strong text-white">
                <Check
                    aria-hidden="true"
                    strokeWidth={2}
                    className="size-3.5"
                />
            </button>
            <button
                type="button"
                aria-label="Cancel"
                onClick={onCancel}
                className="flex size-7 cursor-pointer items-center justify-center rounded-md border border-border-input bg-surface-warm text-muted">
                <X
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="size-3.5"
                />
            </button>
            {canRemove ? (
                <button
                    type="button"
                    aria-label="Remove these hours"
                    onClick={onRemove}
                    className="flex size-7 cursor-pointer items-center justify-center rounded-md border border-border-input bg-surface-warm text-muted">
                    <Trash2
                        aria-hidden="true"
                        strokeWidth={1.5}
                        className="size-3.5"
                    />
                </button>
            ) : null}
        </div>
    );
}
