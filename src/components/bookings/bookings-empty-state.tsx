import BookingsHero from "@/components/bookings/bookings-hero";
import GetStartedCard from "@/components/bookings/get-started-card";

// Shown until the creator saves weekly hours for the first time.
export default function BookingsEmptyState() {
    return (
        <div className="pl-1.5">
            <h1 className="mt-2 font-heading text-page-title leading-9 font-semibold text-ink-strong">Bookings</h1>
            <p className="mt-0.5 text-sm leading-5 text-muted">Get booked for 1:1 calls by fans and brands.</p>
            <div className="mt-5">
                <BookingsHero />
                <GetStartedCard />
            </div>
        </div>
    );
}
