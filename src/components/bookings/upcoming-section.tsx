import SectionHeading from "@/components/bookings/section-heading";
import UpcomingRow from "@/components/bookings/upcoming-row";
import type { BookedCall } from "@/data/bookings";
import { getCallTiming } from "@/lib/call-timing";

type UpcomingSectionProps = {
    calls: BookedCall[];
    today: string;
    nowMs: number;
    onJoin: () => void;
    onShowDetails: () => void;
    onShowMore: () => void;
};

export default function UpcomingSection({
    calls,
    today,
    nowMs,
    onJoin,
    onShowDetails,
    onShowMore,
}: UpcomingSectionProps) {
    return (
        <section
            aria-labelledby="upcoming-title"
            className="mt-6.75">
            <SectionHeading
                id="upcoming-title"
                title="UPCOMING"
                count={calls.length}
            />
            {calls.length === 0 ? (
                <p className="mt-2.5 rounded-2xl border border-border px-5 py-6 text-sm text-muted">
                    No more calls this week.
                </p>
            ) : (
                <ul className="mt-2.5 rounded-2xl border border-border bg-white">
                    {calls.map((call) => {
                        const { phase, minutesToStart } = getCallTiming({ call, nowMs });

                        return (
                            <UpcomingRow
                                key={call.id}
                                call={call}
                                isToday={call.date === today}
                                phase={phase}
                                minutesToStart={minutesToStart}
                                onJoin={onJoin}
                                onShowDetails={onShowDetails}
                                onShowMore={onShowMore}
                            />
                        );
                    })}
                </ul>
            )}
        </section>
    );
}
