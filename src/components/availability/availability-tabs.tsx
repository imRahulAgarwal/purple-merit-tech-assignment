import { CalendarDays, CircleDollarSign } from "lucide-react";

export type AvailabilityTab = "availability" | "pricing";

type AvailabilityTabsProps = {
    activeTab: AvailabilityTab;
    onSelect: (tab: AvailabilityTab) => void;
};

const TABS: { key: AvailabilityTab; label: string; Icon: typeof CalendarDays }[] = [
    { key: "availability", label: "Availability", Icon: CalendarDays },
    { key: "pricing", label: "Pricing", Icon: CircleDollarSign },
];

export default function AvailabilityTabs({ activeTab, onSelect }: AvailabilityTabsProps) {
    return (
        <div
            role="tablist"
            aria-label="Availability and pricing"
            className="mt-5.75 inline-flex rounded-xl border border-border bg-surface p-1">
            {TABS.map(({ key, label, Icon }) => {
                const isActive = key === activeTab;

                return (
                    <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => {
                            onSelect(key);
                        }}
                        className={`flex h-9 cursor-pointer items-center gap-2 rounded-lg px-4.75 text-body font-semibold ${isActive ? "bg-ink-strong text-white" : "text-muted"}`}>
                        <Icon
                            aria-hidden="true"
                            strokeWidth={1.5}
                            className="size-4"
                        />
                        {label}
                    </button>
                );
            })}
        </div>
    );
}
