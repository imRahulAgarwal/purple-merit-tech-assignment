import { ArrowUpRight, Handshake } from "lucide-react";
import Link from "next/link";

const RING_SIZES = ["size-60", "size-90", "size-120"];

// Decorative picture on the right of the hero: rings, a tilted request card and a brand pill.
function HeroIllustration() {
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0">
            {RING_SIZES.map((sizeClassName) => {
                return (
                    <span
                        key={sizeClassName}
                        className={`absolute top-52 left-226 -translate-1/2 rounded-full border border-hero-ring ${sizeClassName}`}
                    />
                );
            })}
            <div className="absolute top-30 left-180 w-64 rotate-3 rounded-hero-card bg-white p-4 shadow-pop">
                <div className="flex items-start gap-2.5">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-surface text-nano font-semibold text-ink">
                        P
                    </span>
                    <span className="min-w-0 flex-1">
                        <span className="block text-sm leading-4 font-semibold text-ink-strong">Priya Sharma</span>
                        <span className="block text-tiny leading-4 text-ink">Video · 30 min · Thu 4:00 PM</span>
                    </span>
                    <span className="pt-2.5 text-sm font-bold text-ink-strong">₹1,500</span>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                    <span className="flex h-8 items-center justify-center rounded-lg border border-border text-caption font-semibold text-ink-strong">
                        Decline
                    </span>
                    <span className="flex h-8 items-center justify-center rounded-lg bg-ink-strong text-caption font-semibold text-white">
                        Accept
                    </span>
                </div>
            </div>
            <div className="absolute top-64 left-205 flex h-8 items-center gap-1.5 rounded-full bg-white px-2.5 text-xs font-semibold text-ink-strong">
                <Handshake
                    strokeWidth={1.5}
                    className="size-3"
                />
                Nike wants a collab call
            </div>
        </div>
    );
}

export default function BookingsHero() {
    return (
        <section className="relative h-100 overflow-hidden rounded-3xl bg-ink-strong pt-13 pl-14">
            <HeroIllustration />
            <div className="relative">
                <p className="text-caption leading-5 font-semibold tracking-widest text-hero-eyebrow">
                    BOOKINGS · 1:1 CALLS
                </p>
                <h2 className="mt-4 font-heading text-display leading-10 font-semibold tracking-display text-white">
                    Get paid for your time,
                    <br />
                    and let brands come to you
                </h2>
                <p className="mt-5 max-w-130 text-base leading-6 text-on-dark">
                    Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set the hours
                    and prices — and approve every request.
                </p>
                <Link
                    href="/bookings/availability"
                    className="mt-4 inline-flex h-12 items-center gap-2.5 rounded-xl bg-white px-5 text-base font-semibold text-ink-strong">
                    Set up bookings
                    <ArrowUpRight
                        aria-hidden="true"
                        strokeWidth={1.5}
                        className="size-3.5"
                    />
                </Link>
                <p className="mt-4 text-caption leading-5 text-hero-fine">
                    Takes about 3 minutes. Nothing goes live until you share your link.
                </p>
            </div>
        </section>
    );
}
