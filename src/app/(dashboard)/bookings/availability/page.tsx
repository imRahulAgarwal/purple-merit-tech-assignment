import type { Metadata } from "next";

import AvailabilityPage from "@/components/availability/availability-page";

export const metadata: Metadata = {
    title: "Availability · Creators App",
};

export default function BookingsAvailabilityPage() {
    return <AvailabilityPage />;
}
