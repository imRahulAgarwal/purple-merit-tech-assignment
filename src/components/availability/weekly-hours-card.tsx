import { ShieldCheck } from "lucide-react";

import DayRow from "@/components/availability/day-row";
import { WEEK_DAYS, type DayKey, type DayHours } from "@/data/bookings";

type WeeklyHoursCardProps = {
    weeklyHours: Record<DayKey, DayHours>;
    onToggleDay: (day: DayKey) => void;
};

export default function WeeklyHoursCard({ weeklyHours, onToggleDay }: WeeklyHoursCardProps) {
    return (
        <section className="w-179 shrink-0 rounded-2xl border border-border px-6 pt-6.25 pb-6">
            <h2 className="font-heading text-base leading-6 font-semibold text-ink-strong">Weekly hours</h2>
            <p className="mt-1 text-caption leading-4.5 text-muted">
                Set when you’re free. Fans and brands book from these hours — you approve every request. Brand calls
                follow your AI agent’s hours while it’s on.
            </p>
            <ul className="mt-3.75">
                {WEEK_DAYS.map((day) => {
                    return (
                        <DayRow
                            key={day.key}
                            label={day.label}
                            dayHours={weeklyHours[day.key]}
                            onToggle={() => {
                                onToggleDay(day.key);
                            }}
                        />
                    );
                })}
            </ul>
            <div className="mt-1 flex gap-3 rounded-control bg-surface px-4 py-3">
                <ShieldCheck
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="mt-px size-4 shrink-0 text-ink"
                />
                <p className="text-caption leading-4.5 text-ink">
                    Changes to your hours only apply to new bookings — calls already booked won’t change. Every request
                    needs your approval, and unanswered requests expire after 48h or 2h before the call.
                </p>
            </div>
        </section>
    );
}
