import { CalendarDays, Clock, Video, Wallet, X } from "lucide-react";

import { getConflictLabel } from "@/components/bookings/request-card";
import Button from "@/components/ui/button";
import LetterAvatar from "@/components/ui/letter-avatar";
import Modal from "@/components/ui/modal";
import Pill from "@/components/ui/pill";
import type { BookingRequest } from "@/data/bookings";
import { formatCallTimeRange, formatRupees, getFirstName } from "@/lib/call-format";
import { formatShortDate } from "@/lib/dates";

type RequestDrawerProps = {
    request: BookingRequest | null;
    onClose: () => void;
    onAccept: () => void;
    onDecline: () => void;
};

type DetailRowProps = {
    icon: React.ReactNode;
    label: string;
    value: string;
    note: string | null;
};

function DetailRow({ icon, label, value, note }: DetailRowProps) {
    return (
        <div className="flex gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-surface text-ink">
                {icon}
            </span>
            <div>
                <p className="text-caption leading-4 text-muted">{label}</p>
                <p className="mt-1 text-base leading-5 font-semibold text-ink-strong">{value}</p>
                {note === null ? null : <p className="mt-1.5 text-caption leading-4.25 text-faint">{note}</p>}
            </div>
        </div>
    );
}

// Details of one request (B16). Decline opens the decline modal on top; the parent closes both.
export default function RequestDrawer({ request, onClose, onAccept, onDecline }: RequestDrawerProps) {
    return (
        <Modal
            isOpen={request !== null}
            placement="right"
            onClose={onClose}
            labelledBy="request-drawer-title"
            panelClassName="flex w-125 flex-col">
            {request === null ? null : (
                <>
                    <div className="flex-1 overflow-y-auto px-7 pt-7">
                        <div className="flex items-start gap-3 border-b border-border pb-5">
                            <LetterAvatar
                                name={request.name}
                                size="lg"
                            />
                            <div className="min-w-0 flex-1">
                                <h2
                                    id="request-drawer-title"
                                    className="font-heading text-lg leading-6 font-semibold text-ink-strong">
                                    {request.name}
                                </h2>
                                <p className="mt-0.5 text-sm leading-5 text-muted">
                                    {request.handle}
                                    {request.fanSince === null ? "" : ` · Fan since ${request.fanSince}`}
                                </p>
                                <div className="mt-1.5 flex gap-2">
                                    <Pill variant="neutral">{request.note}</Pill>
                                    <Pill
                                        variant="warning"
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
                            <button
                                type="button"
                                aria-label="Close"
                                onClick={onClose}
                                className="cursor-pointer text-ink">
                                <X
                                    aria-hidden="true"
                                    strokeWidth={1.5}
                                    className="size-5"
                                />
                            </button>
                        </div>
                        <div className="mt-5 flex flex-col gap-5">
                            <DetailRow
                                icon={
                                    <Video
                                        aria-hidden="true"
                                        strokeWidth={1.5}
                                        className="size-4"
                                    />
                                }
                                label="Call"
                                value={`${request.callType === "video" ? "Video" : "Voice"} call · ${request.durationMinutes} min`}
                                note={null}
                            />
                            <DetailRow
                                icon={
                                    <CalendarDays
                                        aria-hidden="true"
                                        strokeWidth={1.5}
                                        className="size-4"
                                    />
                                }
                                label="When"
                                value={`${formatShortDate({ isoDate: request.date })} · ${formatCallTimeRange({ call: request })} IST`}
                                note={
                                    request.conflictCount > 0
                                        ? getConflictLabel({ conflictCount: request.conflictCount, separator: "—" })
                                        : null
                                }
                            />
                            <DetailRow
                                icon={
                                    <Wallet
                                        aria-hidden="true"
                                        strokeWidth={1.5}
                                        className="size-4"
                                    />
                                }
                                label="Payment"
                                value={`${formatRupees({ amount: request.priceRupees })} paid`}
                                note={`Held safely until you accept. Refunded to ${getFirstName({ name: request.name })} automatically if you decline.`}
                            />
                        </div>
                        <div className="mt-5.5 rounded-xl bg-surface px-4 py-3.5">
                            <p className="text-caption font-semibold text-muted">
                                Message from {getFirstName({ name: request.name })}
                            </p>
                            <p className="mt-1.5 text-body leading-5.25 text-ink">“{request.message}”</p>
                        </div>
                    </div>
                    <div className="mx-7 flex justify-end gap-2.5 border-t border-border pt-4.25 pb-7">
                        <Button
                            variant="dangerOutline"
                            size="custom"
                            onClick={onDecline}
                            className="h-10.5 rounded-control px-4.5 text-body leading-5">
                            Decline
                        </Button>
                        <Button
                            size="custom"
                            onClick={onAccept}
                            className="h-10 self-center rounded-control px-4.5 text-body leading-5">
                            Accept
                        </Button>
                    </div>
                </>
            )}
        </Modal>
    );
}
