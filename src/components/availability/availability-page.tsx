"use client";

import { useRouter } from "next/navigation";
import { useEffect, useReducer, useState } from "react";

import AvailabilityHeader, { type SaveStatus } from "@/components/availability/availability-header";
import AvailabilityTabs, { type AvailabilityTab } from "@/components/availability/availability-tabs";
import BarterCard from "@/components/availability/barter-card";
import BookingPagePill from "@/components/availability/booking-page-pill";
import BookingRulesCard from "@/components/availability/booking-rules-card";
import UnavailableDaysCard from "@/components/availability/unavailable-days-card";
import PricingPlaceholder from "@/components/availability/pricing-placeholder";
import UnavailableDaysModal from "@/components/availability/unavailable-days-modal";
import UnsavedChangesDialog, { type UnsavedChangesReason } from "@/components/availability/unsaved-changes-dialog";
import WeeklyHoursCard from "@/components/availability/weekly-hours-card";
import SuccessToast from "@/components/ui/success-toast";
import { TOAST_VISIBLE_MS } from "@/data/bookings";
import { availabilityReducer, isSameAvailability } from "@/lib/availability";
import { useBookings } from "@/providers/bookings-provider";
import { useNavigationGuard } from "@/providers/navigation-guard-provider";

/*
 * The page edits a draft. "Save availability" is enabled only while the draft differs from the
 * saved copy in BookingsProvider. Leaving the page or switching to Pricing with unsaved changes
 * asks first (B09, B10).
 */
export default function AvailabilityPage() {
    const { savedAvailability, saveAvailability } = useBookings();
    const [draft, dispatch] = useReducer(availabilityReducer, savedAvailability);
    const [isSaving, setIsSaving] = useState(false);
    const [isToastVisible, setIsToastVisible] = useState(false);
    const [isUnavailableModalOpen, setIsUnavailableModalOpen] = useState(false);
    const [activeTab, setActiveTab] = useState<AvailabilityTab>("availability");
    const [unsavedReason, setUnsavedReason] = useState<UnsavedChangesReason | null>(null);
    const [pendingHref, setPendingHref] = useState<string | null>(null);
    const router = useRouter();
    const { setGuard } = useNavigationGuard();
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

    useEffect(() => {
        if (isDirty === false) {
            setGuard(null);

            return;
        }

        setGuard((href) => {
            setPendingHref(href);
            setUnsavedReason("leave");

            return true;
        });

        function warnBeforeUnload(event: BeforeUnloadEvent) {
            event.preventDefault();
        }

        window.addEventListener("beforeunload", warnBeforeUnload);

        return () => {
            setGuard(null);
            window.removeEventListener("beforeunload", warnBeforeUnload);
        };
    }, [isDirty, setGuard]);

    async function saveDraft() {
        setIsSaving(true);
        await saveAvailability({ availability: draft });
        setIsSaving(false);
        setIsToastVisible(true);
    }

    function selectTab(tab: AvailabilityTab) {
        if (tab === "pricing" && isDirty) {
            setUnsavedReason("pricing");

            return;
        }

        setActiveTab(tab);
    }

    // Runs after the user picks Discard or Save in the unsaved-changes dialog.
    function continueAfterDialog() {
        setUnsavedReason(null);

        if (unsavedReason === "pricing") {
            setActiveTab("pricing");

            return;
        }

        if (pendingHref !== null) {
            setGuard(null);
            router.push(pendingHref);
        }
    }

    function discardChanges() {
        dispatch({ type: "replaced", availability: savedAvailability });
        continueAfterDialog();
    }

    async function saveAndContinue() {
        await saveDraft();
        continueAfterDialog();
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
            <AvailabilityTabs
                activeTab={activeTab}
                onSelect={selectTab}
            />
            {activeTab === "pricing" ? <PricingPlaceholder /> : null}
            <div className={`mt-6.5 flex items-start gap-6 ${activeTab === "pricing" ? "hidden" : ""}`}>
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
                        onAddClick={() => {
                            setIsUnavailableModalOpen(true);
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
            <UnavailableDaysModal
                isOpen={isUnavailableModalOpen}
                existingRanges={draft.unavailableRanges}
                onAdd={(range) => {
                    dispatch({ type: "unavailableRangeAdded", range });
                }}
                onClose={() => {
                    setIsUnavailableModalOpen(false);
                }}
            />
            <UnsavedChangesDialog
                reason={unsavedReason}
                isSaving={isSaving}
                onDiscard={discardChanges}
                onSave={saveAndContinue}
                onStay={() => {
                    setUnsavedReason(null);
                    setPendingHref(null);
                }}
            />
            <SuccessToast isVisible={isToastVisible}>
                <span>
                    Availability saved{" "}
                    <span className="font-normal opacity-90">· Your booked calls stay as they are</span>
                </span>
            </SuccessToast>
        </div>
    );
}
