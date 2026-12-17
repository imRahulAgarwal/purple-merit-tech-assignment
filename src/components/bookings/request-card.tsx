import { CalendarDays, Check, ChevronRight, Clock } from "lucide-react";

import CallTypeIcon from "@/components/bookings/call-type-icon";
import Button from "@/components/ui/button";
import LetterAvatar from "@/components/ui/letter-avatar";
import Pill from "@/components/ui/pill";
import type { BookingRequest } from "@/data/bookings";
import { formatCallKind, formatCallTimeRange, formatRupees } from "@/lib/call-format";
import { formatShortDate } from "@/lib/dates";

type RequestCardProps = {
    request: BookingRequest;
    // True while its details drawer is open.
    isSelected: boolean;
    onViewDetails: () => void;
    onAccept: () => void;
    onDecline: () => void;
};

export function getConflictLabel({ conflictCount, separator }: { conflictCount: number; separator: string }) {
    const requestLabel = conflictCount === 1 ? "1 other request" : `${conflictCount} other requests`;

    return `${requestLabel} for this time ${separator} the first one you accept gets the slot`;
}

export default function RequestCard({ request, isSelected, onViewDetails, onAccept, onDecline }: RequestCardProps) {
    // The selected card swaps its 1px border for a 2px one, so the padding shrinks by 1px to keep the content still.
    const borderClassName = isSelected
        ? "border-2 border-ink-strong px-5 pt-4.5 pb-4.5"
        : "border border-border px-5.25 pt-4.75 pb-4.75";

    return (
        <li className={`rounded-2xl bg-white ${borderClassName}`}>
            <div className="flex items-start justify-between gap-6">
                <div className="min-w-0">
                    <p className="flex items-center gap-2">
                        <LetterAvatar name={request.name} />
                        <span className="font-heading text-base leading-6 font-semibold text-ink-strong">
                            {request.name}
                        </span>
                        <span className="ml-2.5 flex items-center gap-1.5 text-caption font-medium text-ink">
                            <CallTypeIcon
                                callType={request.callType}
                                className="size-3.5"
                            />
                            {formatCallKind(request)}
                        </span>
                    </p>
                    <p className="mt-0.5 pl-8 text-sm leading-5 text-muted">
                        {request.handle} · {request.note}
                    </p>
                </div>
                <div className="flex flex-col items-end">
                    <p className="text-lg leading-6 font-semibold text-ink-strong">
                        {formatRupees({ amount: request.priceRupees })}
                    </p>
                    <Pill
                        variant="warning"
                        className="mt-1.75"
                        icon={
                            <Clock
                                aria-hidden="true"
                                strokeWidth={1.5}
                                className="size-3"
                            />
                        }>
                        Respond in {request.respondInHours}h
                    </Pill>
                </div>
            </div>
            <p className="mt-2.5 flex items-center gap-2 text-sm leading-5 font-medium text-ink">
                <CalendarDays
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="size-3.5 text-muted"
                />
                {formatShortDate({ isoDate: request.date })} · {formatCallTimeRange({ call: request })}
            </p>
            {request.conflictCount > 0 ? (
                <p className="mt-1.5 inline-flex h-6 items-center gap-2 rounded-md bg-surface px-2.5 text-xs font-medium text-ink">
                    <Clock
                        aria-hidden="true"
                        strokeWidth={1.5}
                        className="size-3"
                    />
                    {getConflictLabel({ conflictCount: request.conflictCount, separator: "·" })}
                </p>
            ) : null}
            <div className="mt-3.25 flex items-center justify-between">
                <button
                    type="button"
                    onClick={onViewDetails}
                    className="flex cursor-pointer items-center gap-1.5 text-sm font-medium text-ink">
                    View details
                    <ChevronRight
                        aria-hidden="true"
                        strokeWidth={1.5}
                        className="size-3.5"
                    />
                </button>
                <div className="flex gap-2.5">
                    <Button
                        variant="secondary"
                        size="sm"
                        onClick={onDecline}
                        className="w-19.5">
                        Decline
                    </Button>
                    <Button
                        size="custom"
                        onClick={onAccept}
                        className="group h-8.25 min-w-18.25 rounded-lg px-4 text-caption leading-4.75">
                        <Check
                            aria-hidden="true"
                            strokeWidth={2}
                            className="hidden size-3.5 group-hover:block group-focus-visible:block"
                        />
                        Accept
                    </Button>
                </div>
            </div>
        </li>
    );
}
