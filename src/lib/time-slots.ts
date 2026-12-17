import type { DayHours, TimeSlot } from "@/data/bookings";
import { formatTime } from "@/lib/time-format";

const STEP_MINUTES = 30;
const LAST_TIME = 23 * 60 + 30;
const NEW_SLOT_GAP_MINUTES = 60;
const NEW_SLOT_LENGTH_MINUTES = 120;

export type TimeOption = {
    value: number;
    label: string;
    disabledLabel?: string;
};

const ALL_TIMES = Array.from({ length: LAST_TIME / STEP_MINUTES + 1 }, (_, index) => {
    return index * STEP_MINUTES;
});

/**
 * A start time is "in use" when it falls inside another slot of the same day or on its edge,
 * so two slots can never touch or overlap.
 */
function isTimeInUse({ minutes, otherSlots }: { minutes: number; otherSlots: TimeSlot[] }) {
    return otherSlots.some((slot) => {
        return minutes >= slot.start && minutes <= slot.end;
    });
}

// The first slot that starts after the given time, which caps how late an end time can be.
function getNextSlotStart({ start, otherSlots }: { start: number; otherSlots: TimeSlot[] }) {
    const laterStarts = otherSlots
        .map((slot) => {
            return slot.start;
        })
        .filter((slotStart) => {
            return slotStart > start;
        });

    return laterStarts.length === 0 ? Infinity : Math.min(...laterStarts);
}

export function getStartOptions({ otherSlots }: { otherSlots: TimeSlot[] }): TimeOption[] {
    return ALL_TIMES.map((minutes) => {
        const isInUse = isTimeInUse({ minutes, otherSlots });

        return {
            value: minutes,
            label: formatTime({ minutes }),
            disabledLabel: isInUse ? "In use" : undefined,
        };
    });
}

export function getEndOptions({ start, otherSlots }: { start: number; otherSlots: TimeSlot[] }): TimeOption[] {
    const nextSlotStart = getNextSlotStart({ start, otherSlots });

    return ALL_TIMES.filter((minutes) => {
        return minutes > start;
    }).map((minutes) => {
        return {
            value: minutes,
            label: formatTime({ minutes }),
            disabledLabel: minutes >= nextSlotStart ? "In use" : undefined,
        };
    });
}

/**
 * Picks the end time after the start changes: the current end if it still fits, otherwise the
 * latest allowed time up to two hours after the start.
 */
export function getValidEnd({ start, end, otherSlots }: { start: number; end: number; otherSlots: TimeSlot[] }) {
    const nextSlotStart = getNextSlotStart({ start, otherSlots });

    if (end > start && end < nextSlotStart) {
        return end;
    }

    return Math.min(start + NEW_SLOT_LENGTH_MINUTES, nextSlotStart - STEP_MINUTES, LAST_TIME);
}

/**
 * Suggested times for a new slot: one hour after the day's last slot ends, two hours long
 * (the design shows 7:00 – 9:00 PM after a slot that ends at 6:00 PM). Falls back to the first
 * free time when the day is too full for that.
 */
export function getNewSlotDefaults({ slots }: { slots: TimeSlot[] }): TimeSlot | null {
    const lastEnd = Math.max(
        0,
        ...slots.map((slot) => {
            return slot.end;
        })
    );
    const suggestedStart = slots.length === 0 ? 10 * 60 : lastEnd + NEW_SLOT_GAP_MINUTES;
    const freeStarts = getStartOptions({ otherSlots: slots }).filter((option) => {
        return option.disabledLabel === undefined && option.value < LAST_TIME;
    });

    if (freeStarts.length === 0) {
        return null;
    }

    const start = freeStarts.some((option) => {
        return option.value === suggestedStart;
    })
        ? suggestedStart
        : freeStarts[0].value;

    return { start, end: getValidEnd({ start, end: start + NEW_SLOT_LENGTH_MINUTES, otherSlots: slots }) };
}

export function sortSlots({ slots }: { slots: TimeSlot[] }) {
    return [...slots].sort((first, second) => {
        return first.start - second.start;
    });
}

export function hasSameHours({ first, second }: { first: DayHours; second: DayHours }) {
    return first.isOn && second.isOn && JSON.stringify(first.slots) === JSON.stringify(second.slots);
}
