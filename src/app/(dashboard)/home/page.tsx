import type { Metadata } from "next";
import HomeSkeleton from "@/components/home/home-skeleton";
import { DASHBOARD_USER } from "@/data/dashboard";

export const metadata: Metadata = {
    title: "Home · Creators App",
};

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
