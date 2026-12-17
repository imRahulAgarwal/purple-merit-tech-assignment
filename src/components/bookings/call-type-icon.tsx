import { Phone, Video } from "lucide-react";

import type { CallType } from "@/data/bookings";

// Video or phone icon for a call.
export default function CallTypeIcon({ callType, className }: { callType: CallType; className: string }) {
    const Icon = callType === "video" ? Video : Phone;

    return (
        <Icon
            aria-hidden="true"
            strokeWidth={1.5}
            className={className}
        />
    );
}
