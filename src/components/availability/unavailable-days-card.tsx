import { X } from "lucide-react";

import Button from "@/components/ui/button";
import type { UnavailableRange } from "@/data/bookings";
import { getRangeDateBox } from "@/lib/dates";

type UnavailableDaysCardProps = {
    ranges: UnavailableRange[];
    onRemove: (id: string) => void;
    onAddClick: () => void;
};

export default function UnavailableDaysCard({ ranges, onRemove, onAddClick }: UnavailableDaysCardProps) {
    return (
        <section className="rounded-2xl border border-border p-5">
            <h2 className="font-heading text-base leading-6 font-semibold text-ink-strong">Unavailable days</h2>
            <p className="mt-3 text-xs leading-4 text-muted">
                No one can book you on these days. If your AI agent is on, it still takes brand calls.
            </p>
            <ul className="mt-4.5 flex flex-col gap-2">
                {ranges.map((range) => {
                    const dateBox = getRangeDateBox(range);
                    const title = range.note === "" ? "Unavailable" : range.note;

                    return (
                        <li
                            key={range.id}
                            className="flex h-13.75 items-center gap-3 rounded-control bg-surface pr-4 pl-3.5">
                            <span className="flex w-14 shrink-0 flex-col items-center">
                                <span className="text-micro leading-3 font-medium text-faint">{dateBox.month}</span>
                                <span className="text-base leading-5 font-semibold text-ink-strong">
                                    {dateBox.days}
                                </span>
                            </span>
                            <span className="min-w-0 flex-1">
                                <span className="block truncate text-caption leading-4.5 font-semibold text-ink-strong">
                                    {title}
                                </span>
                                <span className="block text-xs leading-4 text-muted">Unavailable all day</span>
                            </span>
                            <button
                                type="button"
                                aria-label={`Remove ${title}`}
                                onClick={() => {
                                    onRemove(range.id);
                                }}
                                className="cursor-pointer text-muted">
                                <X
                                    aria-hidden="true"
                                    strokeWidth={1.5}
                                    className="size-3.5"
                                />
                            </button>
                        </li>
                    );
                })}
            </ul>
            <Button
                variant="secondary"
                size="custom"
                onClick={onAddClick}
                className="mt-3 h-8.75 w-full rounded-lg text-sm">
                Add unavailable days
            </Button>
        </section>
    );
}
