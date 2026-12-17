"use client";

import { useEffect, useReducer, useState } from "react";

import AvailabilityHeader, { type SaveStatus } from "@/components/availability/availability-header";
import BarterCard from "@/components/availability/barter-card";
import BookingPagePill from "@/components/availability/booking-page-pill";
import BookingRulesCard from "@/components/availability/booking-rules-card";
import UnavailableDaysCard from "@/components/availability/unavailable-days-card";
import WeeklyHoursCard from "@/components/availability/weekly-hours-card";
import SuccessToast from "@/components/ui/success-toast";
import { TOAST_VISIBLE_MS } from "@/data/bookings";
import { availabilityReducer, isSameAvailability } from "@/lib/availability";
import { useBookings } from "@/providers/bookings-provider";

/*
 * The page edits a draft. "Save availability" is enabled only while the draft differs from the
 * saved copy in BookingsProvider.
 */
export default function AvailabilityPage() {
    const { savedAvailability, saveAvailability } = useBookings();
    const [draft, dispatch] = useReducer(availabilityReducer, savedAvailability);
    const [isSaving, setIsSaving] = useState(false);
    const [isToastVisible, setIsToastVisible] = useState(false);
    const isDirty = isSameAvailability({ first: draft, second: savedAvailability }) === false;

    let saveStatus: SaveStatus = "clean";

    if (isSaving) {
        saveStatus = "saving";
    } else if (isDirty) {
        saveStatus = "dirty";
    }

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

    async function saveDraft() {
        setIsSaving(true);
        await saveAvailability({ availability: draft });
        setIsSaving(false);
        setIsToastVisible(true);
    }

    return (
        <div className="pb-20">
            <AvailabilityHeader
                timezone={draft.timezone}
                saveStatus={saveStatus}
                onTimezoneChange={(timezone) => {
                    dispatch({ type: "timezoneChanged", timezone });
                }}
                onSave={saveDraft}
            />
            <div className="mt-5.5 flex items-start gap-6">
                <WeeklyHoursCard
                    weeklyHours={draft.weeklyHours}
                    onToggleDay={(day) => {
                        dispatch({ type: "dayToggled", day });
                    }}
                    onSaveSlot={({ day, slotIndex, slot }) => {
                        dispatch({ type: "slotSaved", day, slotIndex, slot });
                    }}
                    onRemoveSlot={({ day, slotIndex }) => {
                        dispatch({ type: "slotRemoved", day, slotIndex });
                    }}
                    onCopyHours={({ fromDay, toDays }) => {
                        dispatch({ type: "hoursCopied", fromDay, toDays });
                    }}
                />
                <div className="flex w-90 shrink-0 flex-col gap-4.5">
                    <UnavailableDaysCard
                        ranges={draft.unavailableRanges}
                        onRemove={(id) => {
                            dispatch({ type: "unavailableRangeRemoved", id });
                        }}
                    />
                    <BookingRulesCard
                        bookingRules={draft.bookingRules}
                        onChange={({ rule, value }) => {
                            dispatch({ type: "bookingRuleChanged", rule, value });
                        }}
                        onReset={() => {
                            dispatch({ type: "bookingRulesReset" });
                        }}
                    />
                    <BarterCard />
                </div>
            </div>
            <BookingPagePill />
            <SuccessToast isVisible={isToastVisible}>
                <span>
                    Availability saved{" "}
                    <span className="font-normal opacity-90">· Your booked calls stay as they are</span>
                </span>
            </SuccessToast>
        </div>
    );
}
