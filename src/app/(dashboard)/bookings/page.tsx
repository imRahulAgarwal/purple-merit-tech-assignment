import type { Metadata } from "next";

import BookingsDashboard from "@/components/bookings/bookings-dashboard";
import BookingsEmptyState from "@/components/bookings/bookings-empty-state";

export const metadata: Metadata = {
    title: "Bookings · Creators App",
};

// "?setup=0" shows the page as a creator who has not set up bookings yet sees it.
export default async function BookingsPage({ searchParams }: PageProps<"/bookings">) {
    const { setup } = await searchParams;

    if (setup === "0") {
        return <BookingsEmptyState />;
    }

    return <BookingsDashboard />;
}
