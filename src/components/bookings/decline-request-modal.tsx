"use client";

import { Wallet, X } from "lucide-react";
import { useState } from "react";

import Button from "@/components/ui/button";
import Checkbox from "@/components/ui/checkbox";
import Modal from "@/components/ui/modal";
import { DECLINE_MESSAGE_MAX_LENGTH, DECLINE_REASONS, type BookingRequest } from "@/data/bookings";
import { formatCallKind, formatRupees, getFirstName } from "@/lib/call-format";
import { formatShortDate } from "@/lib/dates";
import { formatTime } from "@/lib/time-format";
import { useBookings } from "@/providers/bookings-provider";

type DeclineRequestModalProps = {
    request: BookingRequest | null;
    onCancel: () => void;
    onConfirm: () => void;
};

type DeclineFormProps = {
    request: BookingRequest;
    onCancel: () => void;
    onConfirm: () => void;
};

// Mounted per request, so the reason, message and checkbox start fresh each time.
function DeclineForm({ request, onCancel, onConfirm }: DeclineFormProps) {
    const { savedAvailability } = useBookings();
    const [reason, setReason] = useState(DECLINE_REASONS[0]);
    const [message, setMessage] = useState("");
    const [isSendingLink, setIsSendingLink] = useState(true);
    const firstName = getFirstName({ name: request.name });
    const price = formatRupees({ amount: request.priceRupees });

    return (
        <>
            <button
                type="button"
                aria-label="Close"
                onClick={onCancel}
                className="absolute top-9.25 right-7 cursor-pointer text-ink">
                <X
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="size-5"
                />
            </button>
            <h2
                id="decline-request-title"
                className="font-heading text-xl leading-7 font-semibold text-ink-strong">
                Decline {firstName}’s request?
            </h2>
            <p className="mt-0.5 text-sm leading-5 text-muted">
                {formatShortDate({ isoDate: request.date })} · {formatTime({ minutes: request.start })} ·{" "}
                {formatCallKind(request)} · {price}
            </p>
            <fieldset className="mt-3">
                <legend className="text-sm font-semibold text-ink">Reason</legend>
                <div className="mt-2 flex flex-wrap gap-2">
                    {DECLINE_REASONS.map((option) => {
                        const isSelected = option === reason;

                        return (
                            <button
                                key={option}
                                type="button"
                                aria-pressed={isSelected}
                                onClick={() => {
                                    setReason(option);
                                }}
                                className={`h-8.25 cursor-pointer rounded-full px-3.5 text-caption ${isSelected ? "bg-ink-strong font-medium text-white" : "border border-border bg-white text-ink"}`}>
                                {option}
                            </button>
                        );
                    })}
                </div>
            </fieldset>
            <label
                htmlFor="decline-message"
                className="mt-3.5 block text-sm font-semibold text-ink">
                Message for {firstName} <span className="ml-1 font-normal text-faint">(optional)</span>
            </label>
            <p className="mt-1.5 text-caption leading-4 text-muted">
                {firstName} will see this. A short note on why helps.
            </p>
            <div className="relative mt-1.5">
                <textarea
                    id="decline-message"
                    value={message}
                    maxLength={DECLINE_MESSAGE_MAX_LENGTH}
                    placeholder={`e.g. “So sorry ${firstName}, I’m travelling that day — would love to chat another time!”`}
                    onChange={(event) => {
                        setMessage(event.target.value);
                    }}
                    className="block h-22.75 w-full resize-none rounded-control border border-border-input px-4 pt-3 pb-6 text-body leading-5.5 text-ink-strong outline-none placeholder:text-disabled-text focus:border-2 focus:border-ink-strong focus:px-3.75 focus:pt-2.75"
                />
                <span className="pointer-events-none absolute right-4 bottom-2 text-xs text-faint">
                    {message.length} / {DECLINE_MESSAGE_MAX_LENGTH}
                </span>
            </div>
            <div className="mt-4.5 flex gap-3">
                <Checkbox
                    checked={isSendingLink}
                    label={`Send my booking link so ${firstName} can pick another time`}
                    onChange={() => {
                        setIsSendingLink((value) => {
                            return value === false;
                        });
                    }}
                />
                <div>
                    <p className="text-sm leading-5 font-medium text-ink-strong">
                        Send my booking link so {firstName} can pick another time
                    </p>
                    <p className="mt-1 text-caption leading-4 text-muted">
                        They’ll see your open times for the next {savedAvailability.bookingRules.bookAheadDays} days.
                    </p>
                </div>
            </div>
            <p className="mt-2.5 flex h-11.5 items-center gap-3 rounded-control bg-surface px-4 text-xs text-ink">
                <Wallet
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="size-4 shrink-0"
                />
                {firstName} gets {request.possessivePronoun} {price} back automatically. The slot opens up for others.
            </p>
            <div className="mt-3 flex justify-end gap-2.5">
                <Button
                    variant="secondary"
                    size="custom"
                    onClick={onCancel}
                    className="h-10.5 rounded-control px-4.5 text-body leading-5">
                    Cancel
                </Button>
                <Button
                    variant="danger"
                    size="custom"
                    onClick={onConfirm}
                    className="h-10 self-center rounded-control px-4.5 text-body leading-5">
                    Decline request
                </Button>
            </div>
        </>
    );
}

// Decline confirmation. The reason, message and link choice are not sent anywhere: there is no backend.
export default function DeclineRequestModal({ request, onCancel, onConfirm }: DeclineRequestModalProps) {
    return (
        <Modal
            isOpen={request !== null}
            onClose={onCancel}
            labelledBy="decline-request-title"
            panelClassName="relative mt-61.25 mb-10 w-140 px-7 pt-7 pb-7">
            {request === null ? null : (
                <DeclineForm
                    key={request.id}
                    request={request}
                    onCancel={onCancel}
                    onConfirm={onConfirm}
                />
            )}
        </Modal>
    );
}
