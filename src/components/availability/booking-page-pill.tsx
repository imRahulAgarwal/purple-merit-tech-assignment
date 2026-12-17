"use client";

import { ArrowUpRight, Globe } from "lucide-react";
import { useEffect, useState } from "react";

import { BOOKING_PAGE_URL, LINK_COPIED_MS } from "@/data/bookings";

// Floating pill at the bottom right of the Availability page with the public booking link.
export default function BookingPagePill() {
    const [isCopied, setIsCopied] = useState(false);

    useEffect(() => {
        if (isCopied === false) {
            return;
        }

        const timer = setTimeout(() => {
            setIsCopied(false);
        }, LINK_COPIED_MS);

        return () => {
            clearTimeout(timer);
        };
    }, [isCopied]);

    async function copyLink() {
        await navigator.clipboard.writeText(`https://${BOOKING_PAGE_URL}`);
        setIsCopied(true);
    }

    return (
        <div className="fixed right-8 bottom-7 z-20 flex h-10.75 items-center rounded-full border border-border bg-white py-1 pr-1 pl-4.5 shadow-pop">
            <Globe
                aria-hidden="true"
                strokeWidth={1.5}
                className="size-4 text-ink"
            />
            <span className="mr-3 ml-3 flex flex-col">
                <span className="text-tiny leading-3.25 text-muted">Your booking page</span>
                <span className="text-sm leading-4.25 font-semibold text-ink-strong">{BOOKING_PAGE_URL}</span>
            </span>
            <button
                type="button"
                onClick={copyLink}
                className="h-8.75 w-15.5 cursor-pointer rounded-full border border-border text-sm font-semibold text-ink-strong">
                {isCopied ? "Copied" : "Copy"}
            </button>
            <a
                href="#"
                target="_blank"
                rel="noreferrer"
                className="ml-2 flex h-8.75 w-21 items-center justify-center gap-1.5 rounded-full bg-ink-strong text-sm font-semibold text-white">
                <ArrowUpRight
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="size-3.5"
                />
                Open
            </a>
        </div>
    );
}
