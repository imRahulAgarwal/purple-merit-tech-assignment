"use client";

import { Video, X } from "lucide-react";
import { useEffect, useState } from "react";

import Button from "@/components/ui/button";
import LetterAvatar from "@/components/ui/letter-avatar";
import SuccessToast from "@/components/ui/success-toast";
import { REMIND_AGAIN_MINUTES, TOAST_VISIBLE_MS } from "@/data/bookings";
import { getActiveCalls, getCallTiming } from "@/lib/call-timing";
import { formatCallKind, getFirstName } from "@/lib/call-format";
import { useBookings } from "@/providers/bookings-provider";
import { useMockNow } from "@/providers/mock-clock-provider";

const MS_PER_MINUTE = 60_000;

/*
 * Card at the top right of every dashboard page while a call is about to start (B13) or has
 * started (B14). Dismissing hides it for that state only, so the live card still shows later.
 * "Remind me in 5 min" hides it and brings it back 5 minutes later.
 */
export default function CallNotification() {
    const { bookedCalls } = useBookings();
    const nowMs = useMockNow();
    const [hiddenUntil, setHiddenUntil] = useState<Record<string, number>>({});
    const [isToastVisible, setIsToastVisible] = useState(false);
    const call = getActiveCalls({ calls: bookedCalls, nowMs }).at(0);

    useEffect(() => {
        if (isToastVisible === false) {
            return;
        }

        const timer = setTimeout(() => {
            setIsToastVisible(false);
        }, TOAST_VISIBLE_MS);

        return () => {
            clearTimeout(timer);
        };
    }, [isToastVisible]);

    const toast = <SuccessToast isVisible={isToastVisible}>Opening lobby…</SuccessToast>;

    if (call === undefined) {
        return toast;
    }

    const { phase, minutesToStart } = getCallTiming({ call, nowMs });
    const stateKey = `${call.id}:${phase}`;
    const isHidden = nowMs < (hiddenUntil[stateKey] ?? 0);

    if ((phase !== "open" && phase !== "live") || isHidden) {
        return toast;
    }

    const isLive = phase === "live";
    const firstName = getFirstName({ name: call.name });

    function hideUntil({ untilMs }: { untilMs: number }) {
        setHiddenUntil((current) => {
            return { ...current, [stateKey]: untilMs };
        });
    }

    function dismiss() {
        hideUntil({ untilMs: Number.POSITIVE_INFINITY });
    }

    function openLobby() {
        dismiss();
        setIsToastVisible(true);
    }

    return (
        <>
            <section
                role="status"
                aria-label="Call reminder"
                className="fixed top-6 right-6 z-40 w-89.75 rounded-2xl border border-border bg-white p-4 shadow-pop">
                <div className="flex items-start gap-3">
                    <LetterAvatar
                        name={call.name}
                        size="md"
                    />
                    <div className="min-w-0 flex-1">
                        {isLive ? (
                            <p className="flex items-center gap-1.5 text-tiny leading-4 font-semibold tracking-call-label text-danger-text">
                                <span className="size-1.5 rounded-full bg-danger" />
                                LIVE NOW
                            </p>
                        ) : (
                            <p className="text-tiny leading-4 font-semibold tracking-call-label text-muted">
                                STARTS IN {minutesToStart} MIN
                            </p>
                        )}
                        <p className="mt-0.5 font-heading text-body leading-5 font-semibold text-ink-strong">
                            {isLive
                                ? `${firstName} is waiting — your call has started`
                                : `Your call with ${firstName} is coming up`}
                        </p>
                        <p className="mt-0.5 text-xs leading-4 text-muted">
                            {call.name} · {formatCallKind(call)}
                        </p>
                    </div>
                    <button
                        type="button"
                        aria-label="Dismiss"
                        onClick={dismiss}
                        className="cursor-pointer text-faint">
                        <X
                            aria-hidden="true"
                            strokeWidth={1.5}
                            className="size-4"
                        />
                    </button>
                </div>
                <div className="mt-2.75 grid grid-cols-2 gap-2">
                    {isLive ? (
                        <Button
                            variant="secondary"
                            size="custom"
                            onClick={dismiss}
                            className="h-8.75 rounded-lg px-4 text-sm">
                            Dismiss
                        </Button>
                    ) : (
                        <Button
                            variant="secondary"
                            size="custom"
                            onClick={() => {
                                hideUntil({ untilMs: nowMs + REMIND_AGAIN_MINUTES * MS_PER_MINUTE });
                            }}
                            className="h-8.75 rounded-lg px-4 text-sm">
                            Remind me in {REMIND_AGAIN_MINUTES} min
                        </Button>
                    )}
                    <Button
                        variant={isLive ? "danger" : "primary"}
                        size="custom"
                        onClick={openLobby}
                        className="h-8.25 self-center rounded-lg px-4 text-sm">
                        <Video
                            aria-hidden="true"
                            strokeWidth={1.5}
                            className="size-4"
                        />
                        {isLive ? "Join now" : "Open lobby"}
                    </Button>
                </div>
            </section>
            {toast}
        </>
    );
}
