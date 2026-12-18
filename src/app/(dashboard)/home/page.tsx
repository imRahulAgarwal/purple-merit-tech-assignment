import type { Metadata } from "next";
import HomeSkeleton from "@/components/home/home-skeleton";
import { DASHBOARD_USER } from "@/data/dashboard";

export const metadata: Metadata = {
    title: "Home · Creators App",
};

/*
 * In the design this page is shown with Bookings highlighted in the sidebar. It is not the Bookings
 * page, so it lives at /home with Home highlighted. The skeleton is all the design provides.
 */
export default function HomePage() {
    return (
        <>
            <h1 className="font-heading text-2xl leading-8 font-semibold text-ink-strong">
                Good afternoon, {DASHBOARD_USER.firstName}
            </h1>
            <p className="mt-5 text-sm leading-5 text-muted">Here&apos;s what&apos;s happening with your page today.</p>
            <HomeSkeleton />
        </>
    );
}
