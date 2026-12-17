import { Clock, Ellipsis, Video } from "lucide-react";

import CallTypeIcon from "@/components/bookings/call-type-icon";
import DateBox from "@/components/bookings/date-box";
import Button from "@/components/ui/button";
import LetterAvatar from "@/components/ui/letter-avatar";
import Pill from "@/components/ui/pill";
import type { BookedCall } from "@/data/bookings";
import { formatDuration, type CallPhase } from "@/lib/call-timing";
import { formatCallKind, formatCallTimeRange, formatRupees } from "@/lib/call-format";

type UpcomingRowProps = {
    call: BookedCall;
    isToday: boolean;
    phase: CallPhase;
    minutesToStart: number;
    onJoin: () => void;
    onShowDetails: () => void;
    onShowMore: () => void;
};

function CallStatus({
    isToday,
    phase,
    minutesToStart,
    onJoin,
    onShowDetails,
}: Omit<UpcomingRowProps, "call" | "onShowMore">) {
    if (phase === "live") {
        return (
            <>
                <Pill
                    variant="danger"
                    size="md"
                    icon={<span className="size-1.5 rounded-full bg-danger" />}>
                    Live
                </Pill>
                <Button
                    variant="danger"
                    size="custom"
                    onClick={onJoin}
                    className="h-8.25 rounded-lg px-4 text-caption leading-4.75">
                    <Video
                        aria-hidden="true"
                        strokeWidth={1.5}
                        className="size-4"
                    />
                    Join now
                </Button>
            </>
        );
    }

    if (phase === "open") {
        return (
            <>
                <Pill
                    variant="success"
                    size="md"
                    icon={
                        <Clock
                            aria-hidden="true"
                            strokeWidth={1.5}
                            className="size-3.5"
                        />
                    }>
                    Starts in {formatDuration({ minutes: minutesToStart })}
                </Pill>
                <Button
                    size="sm"
                    onClick={onJoin}
                    className="w-19.5">
                    <Video
                        aria-hidden="true"
                        strokeWidth={1.5}
                        className="size-4"
                    />
                    Join
                </Button>
            </>
        );
    }

    if (isToday) {
        return (
            <p className="flex items-center gap-2 text-sm font-medium text-ink">
                <Clock
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="size-3.5"
                />
                Starts in {formatDuration({ minutes: minutesToStart })}
            </p>
        );
    }

    return (
        <Button
            variant="secondary"
            size="custom"
            onClick={onShowDetails}
            className="h-8.75 w-18.5 rounded-lg text-sm">
            Details
        </Button>
    );
}

export default function UpcomingRow({
    call,
    isToday,
    phase,
    minutesToStart,
    onJoin,
    onShowDetails,
    onShowMore,
}: UpcomingRowProps) {
    return (
        <li className="flex h-21.75 items-center border-b border-border pr-7.25 pl-5 last:border-b-0">
            <DateBox
                isoDate={call.date}
                isToday={isToday}
            />
            <div className="ml-4 flex min-w-0 flex-1 items-start gap-2.5">
                <LetterAvatar name={call.name} />
                <div className="min-w-0">
                    <p className="font-heading text-body leading-5 font-semibold text-ink-strong">{call.name}</p>
                    <p className="mt-1 flex items-center gap-2 text-sm leading-5 text-muted">
                        <CallTypeIcon
                            callType={call.callType}
                            className="size-3.5"
                        />
                        {formatCallTimeRange({ call })} · {formatCallKind(call)} ·{" "}
                        {formatRupees({ amount: call.priceRupees })}
                    </p>
                </div>
            </div>
            <div className="flex items-center gap-4">
                <CallStatus
                    isToday={isToday}
                    phase={phase}
                    minutesToStart={minutesToStart}
                    onJoin={onJoin}
                    onShowDetails={onShowDetails}
                />
                <button
                    type="button"
                    aria-label={`More actions for the call with ${call.name}`}
                    onClick={onShowMore}
                    className="ml-2 cursor-pointer text-ink">
                    <Ellipsis
                        aria-hidden="true"
                        strokeWidth={1.5}
                        className="size-4"
                    />
                </button>
            </div>
        </li>
    );
}
