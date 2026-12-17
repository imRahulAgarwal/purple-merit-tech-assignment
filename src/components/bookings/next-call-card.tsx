import LetterAvatar from "@/components/ui/letter-avatar";
import { JOIN_OPENS_MINUTES_BEFORE, type BookedCall } from "@/data/bookings";
import { formatStartedAgo, formatDuration, getCallTiming } from "@/lib/call-timing";
import { formatCallKind, getFirstName } from "@/lib/call-format";
import { formatShortDate } from "@/lib/dates";
import { formatTime } from "@/lib/time-format";

type NextCallCardProps = {
    call: BookedCall;
    today: string;
    nowMs: number;
    onJoin: () => void;
};

// Chip, countdown, button and hint for each call state (spec §8.7).
function getCardState({ call, nowMs }: { call: BookedCall; nowMs: number }) {
    const { phase, minutesToStart, minutesSinceStart } = getCallTiming({ call, nowMs });
    const firstName = getFirstName({ name: call.name });

    if (phase === "live") {
        return {
            chip: "Live now",
            status: formatStartedAgo({ minutesSinceStart }),
            button: { label: "Join now", className: "bg-danger text-white", isEnabled: true },
            hint: `${firstName} is waiting for you.`,
        };
    }

    if (phase === "open") {
        return {
            chip: "Next call",
            status: `in ${formatDuration({ minutes: minutesToStart })}`,
            button: { label: "Join call", className: "bg-white text-ink-strong", isEnabled: true },
            hint: `Check your camera and mic in the lobby before ${firstName} joins.`,
        };
    }

    return {
        chip: "Next call",
        status: `in ${formatDuration({ minutes: minutesToStart })}`,
        button: {
            label: `Opens at ${formatTime({ minutes: call.start - JOIN_OPENS_MINUTES_BEFORE })}`,
            className: "bg-dark-raised text-on-dark",
            isEnabled: false,
        },
        hint: `You can join ${JOIN_OPENS_MINUTES_BEFORE} minutes before the call.`,
    };
}

export default function NextCallCard({ call, today, nowMs, onJoin }: NextCallCardProps) {
    const { chip, status, button, hint } = getCardState({ call, nowMs });
    const dayLabel = call.date === today ? "Today" : formatShortDate({ isoDate: call.date });

    return (
        <section
            aria-label="Next call"
            className="rounded-2xl bg-ink-strong px-5 pt-5 pb-4.75">
            <div className="flex items-center justify-between">
                <p className="flex h-5.5 items-center rounded-full bg-dark-raised px-2.5 text-xs font-medium text-on-dark">
                    {chip}
                </p>
                <p
                    aria-live="polite"
                    className="text-caption text-on-dark">
                    {status}
                </p>
            </div>
            <div className="mt-3 flex items-center gap-3">
                <LetterAvatar
                    name={call.name}
                    size="md"
                    isOnDark
                />
                <div>
                    <p className="font-heading text-base leading-5 font-semibold text-white">{call.name}</p>
                    <p className="mt-1 text-caption leading-4 text-on-dark">
                        {dayLabel} · {formatTime({ minutes: call.start })} · {formatCallKind(call)}
                    </p>
                </div>
            </div>
            <button
                type="button"
                disabled={button.isEnabled === false}
                onClick={onJoin}
                className={`mt-4.5 h-8 w-full rounded-lg text-sm font-semibold enabled:cursor-pointer ${button.className}`}>
                {button.label}
            </button>
            <p className="mt-3.75 text-xs leading-4 text-faint">{hint}</p>
        </section>
    );
}
