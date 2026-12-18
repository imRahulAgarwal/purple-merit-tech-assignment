"use client";

import { ShieldCheck } from "lucide-react";
import { useState } from "react";

import CopyHoursPopover from "@/components/availability/copy-hours-popover";
import DayRow from "@/components/availability/day-row";
import SlotEditor from "@/components/availability/slot-editor";
import { WEEK_DAYS, type DayHours, type DayKey, type TimeSlot } from "@/data/bookings";
import { getNewSlotDefaults } from "@/lib/time-slots";

type WeeklyHoursCardProps = {
    weeklyHours: Record<DayKey, DayHours>;
    onToggleDay: (day: DayKey) => void;
    onSaveSlot: (change: { day: DayKey; slotIndex: number | null; slot: TimeSlot }) => void;
    onRemoveSlot: (change: { day: DayKey; slotIndex: number }) => void;
    onCopyHours: (change: { fromDay: DayKey; toDays: DayKey[] }) => void;
};

// Which slot is open in the editor. slotIndex is null for a new slot.
type EditingSlot = {
    day: DayKey;
    slotIndex: number | null;
    initialSlot: TimeSlot;
};

// Only one editor or copy popover is open at a time on the card.
export default function WeeklyHoursCard({
    weeklyHours,
    onToggleDay,
    onSaveSlot,
    onRemoveSlot,
    onCopyHours,
}: WeeklyHoursCardProps) {
    const [editingSlot, setEditingSlot] = useState<EditingSlot | null>(null);
    const [copyingDay, setCopyingDay] = useState<DayKey | null>(null);

    function closeEditor() {
        setEditingSlot(null);
    }

    function closeCopyPopover() {
        setCopyingDay(null);
    }

    function renderEditor({ day, label }: { day: DayKey; label: string }) {
        if (editingSlot === null || editingSlot.day !== day) {
            return null;
        }

        const { slotIndex } = editingSlot;
        const otherSlots = weeklyHours[day].slots.filter((_, index) => {
            return index !== slotIndex;
        });

        return (
            <SlotEditor
                dayLabel={label}
                initialSlot={editingSlot.initialSlot}
                otherSlots={otherSlots}
                canRemove={slotIndex !== null}
                onSave={(slot) => {
                    onSaveSlot({ day, slotIndex, slot });
                    closeEditor();
                }}
                onRemove={() => {
                    if (slotIndex !== null) {
                        onRemoveSlot({ day, slotIndex });
                    }

                    closeEditor();
                }}
                onCancel={closeEditor}
            />
        );
    }

    return (
        <section className="max-w-179 min-w-0 flex-1 rounded-2xl border border-border px-6 pt-6.25 pb-6">
            <h2 className="font-heading text-base leading-6 font-semibold text-ink-strong">Weekly hours</h2>
            <p className="mt-1 text-caption leading-4.5 text-muted">
                Set when you’re free. Fans and brands book from these hours — you approve every request. Brand calls
                follow your AI agent’s hours while it’s on.
            </p>
            <ul className="mt-3.75">
                {WEEK_DAYS.map((day) => {
                    const dayHours = weeklyHours[day.key];

                    return (
                        <DayRow
                            key={day.key}
                            label={day.label}
                            dayHours={dayHours}
                            isCopyOpen={copyingDay === day.key}
                            editor={renderEditor({ day: day.key, label: day.label })}
                            copyPopover={
                                copyingDay === day.key ? (
                                    <CopyHoursPopover
                                        sourceDay={day.key}
                                        weeklyHours={weeklyHours}
                                        onCopy={(toDays) => {
                                            onCopyHours({ fromDay: day.key, toDays });
                                            closeCopyPopover();
                                        }}
                                        onClose={closeCopyPopover}
                                    />
                                ) : null
                            }
                            onToggle={() => {
                                onToggleDay(day.key);
                            }}
                            onEditSlot={(slotIndex) => {
                                setCopyingDay(null);
                                setEditingSlot({ day: day.key, slotIndex, initialSlot: dayHours.slots[slotIndex] });
                            }}
                            onAddSlot={() => {
                                const initialSlot = getNewSlotDefaults({ slots: dayHours.slots });

                                if (initialSlot === null) {
                                    return;
                                }

                                setCopyingDay(null);
                                setEditingSlot({ day: day.key, slotIndex: null, initialSlot });
                            }}
                            onOpenCopy={() => {
                                setEditingSlot(null);
                                setCopyingDay(copyingDay === day.key ? null : day.key);
                            }}
                        />
                    );
                })}
            </ul>
            <div className="mt-1 flex gap-3 rounded-control bg-surface px-4 py-3">
                <ShieldCheck
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="mt-px size-4 shrink-0 text-ink"
                />
                <p className="text-caption leading-4.5 text-ink">
                    Changes to your hours only apply to new bookings — calls already booked won’t change. Every request
                    needs your approval, and unanswered requests expire after 48h or 2h before the call.
                </p>
            </div>
        </section>
    );
}
