import {
    DEFAULT_DAY_SLOT,
    RECOMMENDED_BOOKING_RULES,
    type Availability,
    type BookingRules,
    type DayKey,
    type TimeSlot,
    type UnavailableRange,
} from "@/data/bookings";
import { sortSlots } from "@/lib/time-slots";

export type AvailabilityAction =
    | { type: "dayToggled"; day: DayKey }
    | { type: "slotSaved"; day: DayKey; slotIndex: number | null; slot: TimeSlot }
    | { type: "slotRemoved"; day: DayKey; slotIndex: number }
    | { type: "hoursCopied"; fromDay: DayKey; toDays: DayKey[] }
    | { type: "timezoneChanged"; timezone: string }
    | { type: "bookingRuleChanged"; rule: keyof BookingRules; value: number }
    | { type: "bookingRulesReset" }
    | { type: "unavailableRangeAdded"; range: UnavailableRange }
    | { type: "unavailableRangeRemoved"; id: string }
    | { type: "replaced"; availability: Availability };

export function availabilityReducer(state: Availability, action: AvailabilityAction): Availability {
    switch (action.type) {
        case "dayToggled": {
            const dayHours = state.weeklyHours[action.day];
            const isTurningOn = dayHours.isOn === false;
            // Switching a day off keeps its slots, so they come back when it is switched on again.
            const slots = isTurningOn && dayHours.slots.length === 0 ? [DEFAULT_DAY_SLOT] : dayHours.slots;

            return {
                ...state,
                weeklyHours: { ...state.weeklyHours, [action.day]: { isOn: isTurningOn, slots } },
            };
        }

        case "slotSaved": {
            const dayHours = state.weeklyHours[action.day];
            const otherSlots = dayHours.slots.filter((_, index) => {
                return index !== action.slotIndex;
            });
            const slots = sortSlots({ slots: [...otherSlots, action.slot] });

            return { ...state, weeklyHours: { ...state.weeklyHours, [action.day]: { isOn: true, slots } } };
        }

        case "slotRemoved": {
            const dayHours = state.weeklyHours[action.day];
            const slots = dayHours.slots.filter((_, index) => {
                return index !== action.slotIndex;
            });

            return {
                ...state,
                weeklyHours: { ...state.weeklyHours, [action.day]: { isOn: slots.length > 0, slots } },
            };
        }

        case "hoursCopied": {
            const sourceSlots = state.weeklyHours[action.fromDay].slots;
            const weeklyHours = { ...state.weeklyHours };

            for (const day of action.toDays) {
                weeklyHours[day] = { isOn: true, slots: sourceSlots };
            }

            return { ...state, weeklyHours };
        }

        case "timezoneChanged":
            return { ...state, timezone: action.timezone };
        case "bookingRuleChanged":
            return { ...state, bookingRules: { ...state.bookingRules, [action.rule]: action.value } };
        case "bookingRulesReset":
            return { ...state, bookingRules: RECOMMENDED_BOOKING_RULES };
        case "unavailableRangeAdded":
            // Newest first, as the card lists them.
            return { ...state, unavailableRanges: [action.range, ...state.unavailableRanges] };
        case "unavailableRangeRemoved":
            return {
                ...state,
                unavailableRanges: state.unavailableRanges.filter((range) => {
                    return range.id !== action.id;
                }),
            };
        case "replaced":
            return action.availability;
    }
}

/**
 * Compares a draft with the saved copy, so undoing a change by hand makes the page clean again.
 * Slots of a day that is switched off are ignored: they are kept only to restore the day later.
 */
export function isSameAvailability({ first, second }: { first: Availability; second: Availability }) {
    return (
        JSON.stringify(toComparable({ availability: first })) === JSON.stringify(toComparable({ availability: second }))
    );
}

function toComparable({ availability }: { availability: Availability }) {
    const weeklyHours = Object.fromEntries(
        Object.entries(availability.weeklyHours).map(([day, dayHours]) => {
            return [day, dayHours.isOn ? dayHours.slots : []];
        })
    );

    return { ...availability, weeklyHours };
}
