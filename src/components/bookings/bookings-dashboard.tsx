"use client";

import { ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

import AiAgentCard from "@/components/bookings/ai-agent-card";
import BookingsHeader from "@/components/bookings/bookings-header";
import DeclineRequestModal from "@/components/bookings/decline-request-modal";
import NeedsResponseSection from "@/components/bookings/needs-response-section";
import NextCallCard from "@/components/bookings/next-call-card";
import RequestDrawer from "@/components/bookings/request-drawer";
import StatRow from "@/components/bookings/stat-row";
import UpcomingSection from "@/components/bookings/upcoming-section";
import SuccessToast from "@/components/ui/success-toast";
import { TOAST_VISIBLE_MS, type BookingRequest } from "@/data/bookings";
import { formatRupees, getFirstName } from "@/lib/call-format";
import { getActiveCalls } from "@/lib/call-timing";
import { addDays, formatShortDate, getWallClockParts, getWeekStart } from "@/lib/dates";
import { formatTime } from "@/lib/time-format";
import { useBookings } from "@/providers/bookings-provider";
import { useMockNow } from "@/providers/mock-clock-provider";

type Toast = {
    message: string;
    // Set after a decline, so Undo can put the card back where it was.
    declined: { request: BookingRequest; index: number } | null;
};

/*
 * The set-up Bookings page. Upcoming lists the calls left this week; the Next call card
 * shows the earliest call that has not ended, so it moves on by itself after a call.
 */
export default function BookingsDashboard() {
    const { bookedCalls, requests, acceptRequest, declineRequest, restoreRequest } = useBookings();
    const nowMs = useMockNow();
    const [toast, setToast] = useState<Toast | null>(null);
    const [drawerRequestId, setDrawerRequestId] = useState<string | null>(null);
    const [decliningRequestId, setDecliningRequestId] = useState<string | null>(null);
    const { isoDate: today } = getWallClockParts({ wallClockMs: nowMs });
    const weekEnd = addDays({ isoDate: getWeekStart({ isoDate: today }), days: 6 });
    const activeCalls = getActiveCalls({ calls: bookedCalls, nowMs });
    const callsThisWeek = activeCalls.filter((call) => {
        return call.date <= weekEnd;
    });
    const nextCall = activeCalls.at(0);
    const drawerRequest = findRequest({ requestId: drawerRequestId });
    const decliningRequest = findRequest({ requestId: decliningRequestId });

    useEffect(() => {
        if (toast === null) {
            return;
        }

        const timer = setTimeout(() => {
            setToast(null);
        }, TOAST_VISIBLE_MS);

        return () => {
            clearTimeout(timer);
        };
    }, [toast]);

    function findRequest({ requestId }: { requestId: string | null }) {
        return (
            requests.find((request) => {
                return request.id === requestId;
            }) ?? null
        );
    }

    // The call lobby, call details and the row menu are not designed yet.
    function showNotDesigned({ message }: { message: string }) {
        setToast({ message, declined: null });
    }

    function acceptById(requestId: string) {
        const request = findRequest({ requestId });

        if (request === null) {
            return;
        }

        acceptRequest({ requestId });
        setDrawerRequestId(null);
        setToast({
            message: `Request accepted · ${getFirstName({ name: request.name })} can join at ${formatTime({ minutes: request.start })}, ${formatShortDate({ isoDate: request.date })}`,
            declined: null,
        });
    }

    function confirmDecline() {
        if (decliningRequest === null) {
            return;
        }

        const index = requests.indexOf(decliningRequest);

        declineRequest({ requestId: decliningRequest.id });
        setDecliningRequestId(null);
        setDrawerRequestId(null);
        setToast({
            message: `Request declined · ${getFirstName({ name: decliningRequest.name })} is refunded ${formatRupees({ amount: decliningRequest.priceRupees })}`,
            declined: { request: decliningRequest, index },
        });
    }

    function undoDecline() {
        if (toast === null || toast.declined === null) {
            return;
        }

        restoreRequest(toast.declined);
        setToast(null);
    }

    return (
        <div className="pb-10">
            <BookingsHeader />
            <StatRow />
            <hr className="mt-5.75 w-full max-w-273.25 border-stat-border" />
            <div className="mt-8.25 flex items-start gap-6">
                <div className="max-w-184 min-w-0 flex-1">
                    <a
                        href="#"
                        className="ml-auto flex w-fit items-center gap-1.5 text-sm font-medium text-ink">
                        Past calls
                        <ChevronRight
                            aria-hidden="true"
                            strokeWidth={1.5}
                            className="size-3.5"
                        />
                    </a>
                    <NeedsResponseSection
                        requests={requests}
                        selectedRequestId={drawerRequestId}
                        onViewDetails={setDrawerRequestId}
                        onAccept={acceptById}
                        onDecline={setDecliningRequestId}
                    />
                    <UpcomingSection
                        calls={callsThisWeek}
                        today={today}
                        nowMs={nowMs}
                        onJoin={() => {
                            showNotDesigned({ message: "Opening lobby…" });
                        }}
                        onShowDetails={() => {
                            showNotDesigned({ message: "Call details are coming soon" });
                        }}
                        onShowMore={() => {
                            showNotDesigned({ message: "More actions are coming soon" });
                        }}
                    />
                    {callsThisWeek.length === 0 ? null : (
                        // Its confirm step is not designed, so it only shows a toast.
                        <button
                            type="button"
                            onClick={() => {
                                showNotDesigned({ message: "Cancelling all calls is coming soon" });
                            }}
                            className="mx-auto mt-10.5 flex h-12.25 w-50 cursor-pointer items-center justify-center rounded-xl bg-danger text-sm font-medium text-white">
                            Cancel all upcoming calls
                        </button>
                    )}
                </div>
                <aside className="flex w-85 shrink-0 flex-col gap-4.5">
                    {nextCall === undefined ? null : (
                        <NextCallCard
                            call={nextCall}
                            today={today}
                            nowMs={nowMs}
                            onJoin={() => {
                                showNotDesigned({ message: "Opening lobby…" });
                            }}
                        />
                    )}
                    <AiAgentCard />
                </aside>
            </div>
            <RequestDrawer
                request={drawerRequest}
                onClose={() => {
                    setDrawerRequestId(null);
                }}
                onAccept={() => {
                    if (drawerRequest !== null) {
                        acceptById(drawerRequest.id);
                    }
                }}
                onDecline={() => {
                    setDecliningRequestId(drawerRequestId);
                }}
            />
            <DeclineRequestModal
                request={decliningRequest}
                onCancel={() => {
                    setDecliningRequestId(null);
                }}
                onConfirm={confirmDecline}
            />
            <SuccessToast
                isVisible={toast !== null}
                action={
                    toast === null || toast.declined === null ? null : (
                        <button
                            type="button"
                            onClick={undoDecline}
                            className="cursor-pointer font-semibold underline underline-offset-2">
                            Undo
                        </button>
                    )
                }>
                {toast?.message}
            </SuccessToast>
        </div>
    );
}
