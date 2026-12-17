import { CalendarDays } from "lucide-react";
import Link from "next/link";

export default function BookingsHeader() {
    return (
        <header className="flex items-start justify-between gap-6">
            <div>
                <h1 className="mt-0.75 font-heading text-2xl leading-8 font-semibold text-ink-strong">Bookings</h1>
                <p className="mt-1 text-sm leading-5 text-muted">
                    Manage 1:1 call requests from fans and brands, and your upcoming calls.
                </p>
            </div>
            <Link
                href="/bookings/availability"
                className="mt-1.5 flex h-10.5 items-center gap-2.5 rounded-control border border-border bg-white px-5 text-sm font-semibold text-ink-strong">
                <CalendarDays
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="size-4"
                />
                Manage availability &amp; Pricing
            </Link>
        </header>
    );
}
