// Static values and seed data for the bookings flow. The strings are copied from the design.

export const MOCK_SAVE_DELAY_MS = 800;
export const TOAST_VISIBLE_MS = 5000;
export const LINK_COPIED_MS = 2000;

export const BOOKING_PAGE_URL = "creator.link/aisha";

// "Today" in the mock data. Every date in the design fits Monday 5 October 2026.
export const MOCK_TODAY = "2026-10-05";

export type DayKey = "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday" | "sunday";

export const WEEK_DAYS: { key: DayKey; label: string; shortLabel: string }[] = [
    { key: "monday", label: "Monday", shortLabel: "Mon" },
    { key: "tuesday", label: "Tuesday", shortLabel: "Tue" },
    { key: "wednesday", label: "Wednesday", shortLabel: "Wed" },
    { key: "thursday", label: "Thursday", shortLabel: "Thu" },
    { key: "friday", label: "Friday", shortLabel: "Fri" },
    { key: "saturday", label: "Saturday", shortLabel: "Sat" },
    { key: "sunday", label: "Sunday", shortLabel: "Sun" },
];

// Times are minutes after midnight, e.g. 600 is 10:00 AM.
export type TimeSlot = {
    start: number;
    end: number;
};

export type DayHours = {
    isOn: boolean;
    slots: TimeSlot[];
};

export type UnavailableRange = {
    id: string;
    // ISO dates (yyyy-mm-dd), both days included.
    startDate: string;
    endDate: string;
    note: string;
};

export type BookingRules = {
    breakMinutes: number;
    noticeHours: number;
    bookAheadDays: number;
};

export type Availability = {
    timezone: string;
    weeklyHours: Record<DayKey, DayHours>;
    unavailableRanges: UnavailableRange[];
    bookingRules: BookingRules;
};

export const TIMEZONE_OPTIONS = [
    { value: "Asia/Kolkata", label: "Asia/Kolkata (IST)" },
    { value: "Asia/Dubai", label: "Asia/Dubai (GST)" },
    { value: "Asia/Singapore", label: "Asia/Singapore (SGT)" },
    { value: "Europe/London", label: "Europe/London (GMT)" },
    { value: "America/New_York", label: "America/New_York (EST)" },
];

export const RECOMMENDED_BOOKING_RULES: BookingRules = {
    breakMinutes: 15,
    noticeHours: 24,
    bookAheadDays: 30,
};

// The option lists are not in the design. The defaults are the "recommended" values shown.
export const BOOKING_RULE_FIELDS: {
    key: keyof BookingRules;
    label: string;
    options: { value: number; label: string }[];
}[] = [
    {
        key: "breakMinutes",
        label: "Break between calls",
        options: [
            { value: 0, label: "None" },
            { value: 5, label: "5 min" },
            { value: 10, label: "10 min" },
            { value: 15, label: "15 min" },
            { value: 30, label: "30 min" },
        ],
    },
    {
        key: "noticeHours",
        label: "Notice before a booking",
        options: [
            { value: 2, label: "2 hours" },
            { value: 6, label: "6 hours" },
            { value: 12, label: "12 hours" },
            { value: 24, label: "24 hours" },
            { value: 48, label: "48 hours" },
        ],
    },
    {
        key: "bookAheadDays",
        label: "Book up to",
        options: [
            { value: 7, label: "7 days ahead" },
            { value: 14, label: "14 days ahead" },
            { value: 30, label: "30 days ahead" },
            { value: 60, label: "60 days ahead" },
            { value: 90, label: "90 days ahead" },
        ],
    },
];

function hoursToMinutes({ hours, minutes = 0 }: { hours: number; minutes?: number }) {
    return hours * 60 + minutes;
}

export const INITIAL_AVAILABILITY: Availability = {
    timezone: "Asia/Kolkata",
    weeklyHours: {
        monday: {
            isOn: true,
            slots: [
                { start: hoursToMinutes({ hours: 10 }), end: hoursToMinutes({ hours: 13 }) },
                { start: hoursToMinutes({ hours: 15 }), end: hoursToMinutes({ hours: 18 }) },
            ],
        },
        tuesday: {
            isOn: true,
            slots: [
                { start: hoursToMinutes({ hours: 10 }), end: hoursToMinutes({ hours: 13 }) },
                { start: hoursToMinutes({ hours: 14 }), end: hoursToMinutes({ hours: 18 }) },
            ],
        },
        wednesday: {
            isOn: true,
            slots: [{ start: hoursToMinutes({ hours: 10 }), end: hoursToMinutes({ hours: 18 }) }],
        },
        thursday: {
            isOn: true,
            slots: [
                { start: hoursToMinutes({ hours: 11 }), end: hoursToMinutes({ hours: 13 }) },
                { start: hoursToMinutes({ hours: 14 }), end: hoursToMinutes({ hours: 18 }) },
            ],
        },
        friday: {
            isOn: true,
            slots: [{ start: hoursToMinutes({ hours: 10 }), end: hoursToMinutes({ hours: 16 }) }],
        },
        saturday: {
            isOn: true,
            slots: [{ start: hoursToMinutes({ hours: 11 }), end: hoursToMinutes({ hours: 14 }) }],
        },
        sunday: {
            isOn: false,
            slots: [],
        },
    },
    unavailableRanges: [{ id: "travelling", startDate: "2026-10-15", endDate: "2026-10-18", note: "Travelling" }],
    bookingRules: RECOMMENDED_BOOKING_RULES,
};

// Used when a day with no hours is switched on.
export const DEFAULT_DAY_SLOT: TimeSlot = {
    start: hoursToMinutes({ hours: 10 }),
    end: hoursToMinutes({ hours: 18 }),
};

export type CallType = "video" | "voice";

export type BookedCall = {
    id: string;
    name: string;
    date: string;
    // Minutes after midnight.
    start: number;
    durationMinutes: number;
    callType: CallType;
    priceRupees: number;
};

// Every booked call. Upcoming shows this week's; the add-unavailable-days warning lists the ones in
// the picked range.
export const BOOKED_CALLS: BookedCall[] = [
    {
        id: "kabir-oct-5",
        name: "Kabir Singh",
        date: "2026-10-05",
        start: hoursToMinutes({ hours: 16 }),
        durationMinutes: 30,
        callType: "video",
        priceRupees: 1500,
    },
    {
        id: "ananya-oct-7",
        name: "Ananya Rao",
        date: "2026-10-07",
        start: hoursToMinutes({ hours: 18 }),
        durationMinutes: 15,
        callType: "voice",
        priceRupees: 800,
    },
    {
        id: "meera-oct-10",
        name: "Meera Iyer",
        date: "2026-10-10",
        start: hoursToMinutes({ hours: 12 }),
        durationMinutes: 30,
        callType: "video",
        priceRupees: 1500,
    },
    {
        id: "ananya-oct-21",
        name: "Ananya Rao",
        date: "2026-10-21",
        start: hoursToMinutes({ hours: 18 }),
        durationMinutes: 15,
        callType: "voice",
        priceRupees: 800,
    },
    {
        id: "mamaearth-oct-22",
        name: "Mamaearth",
        date: "2026-10-22",
        start: hoursToMinutes({ hours: 14 }),
        durationMinutes: 30,
        callType: "video",
        priceRupees: 0,
    },
];

export type BookingRequest = {
    id: string;
    name: string;
    handle: string;
    note: string;
    // "Aug 2026". Only shown in the details drawer when known.
    fanSince: string | null;
    // Used in "Priya gets her ₹1,500 back". "their" when we do not know.
    possessivePronoun: "her" | "his" | "their";
    date: string;
    start: number;
    durationMinutes: number;
    callType: CallType;
    priceRupees: number;
    // Static in the mock: the design shows the same values at every time of day.
    respondInHours: number;
    // Other requests for the same time. The first one accepted gets the slot.
    conflictCount: number;
    message: string;
};

export const BOOKING_REQUESTS: BookingRequest[] = [
    {
        id: "priya-oct-8",
        name: "Priya Sharma",
        handle: "@priya.wellness",
        note: "First-time booking",
        fanSince: "Aug 2026",
        possessivePronoun: "her",
        date: "2026-10-08",
        start: hoursToMinutes({ hours: 16 }),
        durationMinutes: 30,
        callType: "video",
        priceRupees: 1500,
        respondInHours: 22,
        conflictCount: 1,
        message:
            "Excited to chat about my wellness routine — first time booking! I’d love tips on building a morning habit.",
    },
    {
        id: "rohan-oct-9",
        name: "Rohan Mehta",
        handle: "@rohan.lifts",
        note: "Booked 2 calls before",
        fanSince: null,
        possessivePronoun: "their",
        date: "2026-10-09",
        start: hoursToMinutes({ hours: 11 }),
        durationMinutes: 15,
        callType: "voice",
        priceRupees: 800,
        respondInHours: 40,
        conflictCount: 0,
        message: "Quick fitness Q&A, following up on your last reel.",
    },
];

export const DECLINE_REASONS = ["I’m not available then", "Not something I offer", "Fully booked this week", "Other"];
export const DECLINE_MESSAGE_MAX_LENGTH = 300;

// The design shows the same placeholder numbers on every card.
export const BOOKING_STATS = [
    { label: "Total live streams", value: 1000, weeklyChange: 12 },
    { label: "Total video calls", value: 1000, weeklyChange: 12 },
    { label: "Total audio calls", value: 1000, weeklyChange: 12 },
    { label: "Total bookings", value: 1000, weeklyChange: 12 },
];

export const AI_AGENT_BRANDS = ["Zomato", "Lenskart"];

// Mock time. "?now=2026-10-05T15:52" overrides it, so every call state can be reviewed.
export const DEFAULT_MOCK_NOW = "2026-10-05T13:45";
export const CLOCK_TICK_MS = 30_000;
export const JOIN_OPENS_MINUTES_BEFORE = 10;
export const REMIND_AGAIN_MINUTES = 5;
