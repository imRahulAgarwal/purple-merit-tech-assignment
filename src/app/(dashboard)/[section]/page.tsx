import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { COMING_SOON_PAGES } from "@/data/dashboard";

// Only the sidebar pages listed in COMING_SOON_PAGES exist. Any other path is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
    return Object.keys(COMING_SOON_PAGES).map((section) => {
        return { section };
    });
}

export async function generateMetadata({ params }: PageProps<"/[section]">): Promise<Metadata> {
    const { section } = await params;
    return { title: `${COMING_SOON_PAGES[section]} · Creators App` };
}

// These sidebar pages are not designed yet.
export default async function ComingSoonPage({ params }: PageProps<"/[section]">) {
    const { section } = await params;
    const title = COMING_SOON_PAGES[section];

    if (title === undefined) {
        notFound();
    }

    return (
        <>
            <h1 className="font-heading text-2xl leading-8 font-semibold text-ink-strong">{title}</h1>
            <p className="mt-0.5 text-sm leading-5 text-muted">This page is coming soon.</p>
        </>
    );
}
