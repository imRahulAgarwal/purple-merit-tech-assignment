import { Radio, TrendingUp } from "lucide-react";

import { BOOKING_STATS } from "@/data/bookings";

// The stat cards use their own grey palette in the design (the "stat-" colours).
export default function StatRow() {
    return (
        <ul className="mt-6.75 grid w-full max-w-273.25 grid-cols-4 gap-6.25">
            {BOOKING_STATS.map((stat) => {
                return (
                    <li
                        key={stat.label}
                        className="h-33.5 rounded-xl border border-stat-border bg-white p-2.5">
                        <div className="h-16 rounded-lg bg-stat-inner px-2 pt-1.75">
                            <p className="flex items-center gap-1.5 text-base leading-5 text-stat-label">
                                <span className="flex size-5 items-center justify-center rounded-box bg-stat-icon-bg text-stat-icon">
                                    <Radio
                                        aria-hidden="true"
                                        strokeWidth={1.5}
                                        className="size-3.5"
                                    />
                                </span>
                                {stat.label}
                            </p>
                            <p className="mt-0.75 pl-6.5 text-title leading-7 font-semibold text-ink-strong">
                                {stat.value.toLocaleString("en-IN")}
                            </p>
                        </div>
                        <p className="mt-5.5 flex items-center gap-1.5 pl-1 text-base leading-5 text-stat-trend">
                            <TrendingUp
                                aria-hidden="true"
                                strokeWidth={1.5}
                                className="size-4 text-stat-up"
                            />
                            <span>
                                <span className="font-medium text-stat-up">+{stat.weeklyChange}</span> from last week
                            </span>
                        </p>
                    </li>
                );
            })}
        </ul>
    );
}
