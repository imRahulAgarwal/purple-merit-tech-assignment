import { ArrowLeft, Globe } from "lucide-react";
import GuardedLink from "@/components/dashboard/guarded-link";
import Button from "@/components/ui/button";
import SelectMenu from "@/components/ui/select-menu";
import { TIMEZONE_OPTIONS } from "@/data/bookings";

export type SaveStatus = "clean" | "dirty" | "saving";

type AvailabilityHeaderProps = {
    timezone: string;
    saveStatus: SaveStatus;
    onTimezoneChange: (timezone: string) => void;
    onSave: () => void;
};

function SaveButton({ saveStatus, onSave }: { saveStatus: SaveStatus; onSave: () => void }) {
    if (saveStatus === "saving") {
        return (
            <Button
                variant="loading"
                size="custom"
                aria-busy="true"
                className="h-9.75 w-23.5 rounded-lg text-body leading-5.25">
                Saving…
            </Button>
        );
    }

    return (
        <Button
            size="custom"
            disabled={saveStatus === "clean"}
            onClick={onSave}
            className="h-9.75 w-36.5 rounded-lg text-body leading-5.25">
            Save availability
        </Button>
    );
}

export default function AvailabilityHeader({
    timezone,
    saveStatus,
    onTimezoneChange,
    onSave,
}: AvailabilityHeaderProps) {
    return (
        <>
            <GuardedLink
                href="/bookings"
                className="-mt-1.5 flex w-fit items-center gap-2 text-sm leading-5 text-muted">
                <ArrowLeft
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="size-3.5"
                />
                Bookings
            </GuardedLink>
            <header className="mt-5.75 flex items-start justify-between gap-6">
                <div>
                    <h1 className="font-heading text-2xl leading-8 font-semibold text-ink-strong">
                        Availability &amp; pricing
                    </h1>
                    <p className="mt-1 text-sm leading-5 text-muted">
                        Set when people can book you, and what your calls cost.
                    </p>
                </div>
                <div className="mt-1 flex items-center gap-3">
                    <SelectMenu
                        label="Time zone"
                        value={timezone}
                        options={TIMEZONE_OPTIONS}
                        onChange={onTimezoneChange}
                        leadingIcon={
                            <Globe
                                aria-hidden="true"
                                strokeWidth={1.5}
                                className="size-4"
                            />
                        }
                        triggerClassName="h-9.75 gap-2 rounded-lg border border-border bg-white pr-4 pl-3.75 text-sm font-medium text-ink"
                        menuClassName="w-57.5"
                    />
                    <SaveButton
                        saveStatus={saveStatus}
                        onSave={onSave}
                    />
                </div>
            </header>
        </>
    );
}
