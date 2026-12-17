import {
    DEFAULT_DAY_SLOT,
    RECOMMENDED_BOOKING_RULES,
    type Availability,
    type BookingRules,
    type DayKey,
} from "@/data/bookings";

export type AvailabilityAction =
    | { type: "dayToggled"; day: DayKey }
    | { type: "timezoneChanged"; timezone: string }
    | { type: "bookingRuleChanged"; rule: keyof BookingRules; value: number }
    | { type: "bookingRulesReset" }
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

        case "timezoneChanged":
            return { ...state, timezone: action.timezone };
        case "bookingRuleChanged":
            return { ...state, bookingRules: { ...state.bookingRules, [action.rule]: action.value } };
        case "bookingRulesReset":
            return { ...state, bookingRules: RECOMMENDED_BOOKING_RULES };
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
