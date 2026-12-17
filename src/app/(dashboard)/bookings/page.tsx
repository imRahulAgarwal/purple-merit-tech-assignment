import type { Metadata } from "next";

import BookingsEmptyState from "@/components/bookings/bookings-empty-state";

export const metadata: Metadata = {
    title: "Bookings · Creators App",
};

export default function BookingsPage() {
    return <BookingsEmptyState />;
}
