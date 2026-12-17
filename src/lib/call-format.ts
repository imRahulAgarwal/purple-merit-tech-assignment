import type { BookedCall, CallType } from "@/data/bookings";
import { formatTimeRange } from "@/lib/time-format";

// "₹1,500", with Indian digit grouping ("₹24,300", "₹1,50,000").
export function formatRupees({ amount }: { amount: number }) {
    return `₹${amount.toLocaleString("en-IN")}`;
}

// "Video · 30 min"
export function formatCallKind({ callType, durationMinutes }: { callType: CallType; durationMinutes: number }) {
    return `${callType === "video" ? "Video" : "Voice"} · ${durationMinutes} min`;
}

// "4:00 – 4:30 PM"
export function formatCallTimeRange({ call }: { call: Pick<BookedCall, "start" | "durationMinutes"> }) {
    return formatTimeRange({ start: call.start, end: call.start + call.durationMinutes });
}

export function getFirstName({ name }: { name: string }) {
    return name.split(" ")[0];
}
