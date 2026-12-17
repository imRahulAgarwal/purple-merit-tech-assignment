import { CalendarDays } from "lucide-react";
import Link from "next/link";

const STEP_COUNT = 2;

function StepNumber({ value }: { value: number }) {
    return (
        <span className="flex size-7 items-center justify-center rounded-md bg-surface text-caption font-semibold text-ink">
            {value}
        </span>
    );
}

/*
 * The design's eyebrow reads "2 STEPS + 2 s OPTIONAL", a typo for the two steps shown (the second
 * one optional). Progress is not designed beyond "0 of 2 done", so it stays at zero.
 */
export default function GetStartedCard() {
    return (
        <section className="mt-5 rounded-2xl border border-border">
            <div className="flex h-13 items-center justify-between border-b border-border px-7">
                <p className="text-caption font-semibold tracking-widest text-muted">
                    GET STARTED · 2 STEPS · 1 OPTIONAL
                </p>
                <div className="flex items-center gap-2.5">
                    <span className="flex gap-1">
                        {Array.from({ length: STEP_COUNT }, (_, index) => {
                            return (
                                <span
                                    key={index}
                                    className="h-1 w-7 rounded-xs bg-border"
                                />
                            );
                        })}
                    </span>
                    <span className="text-caption text-muted">0 of {STEP_COUNT} done</span>
                </div>
            </div>
            <div className="grid grid-cols-2">
                <div className="border-r border-border px-7 py-7">
                    <StepNumber value={1} />
                    <h3 className="mt-2.5 font-heading text-lg leading-6 font-semibold tracking-heading text-ink-strong">
                        Set your hours &amp; prices
                    </h3>
                    <p className="mt-2 text-sm leading-5 text-muted">
                        Pick when people can book you and what each call costs — all on one page.
                    </p>
                    <Link
                        href="/bookings/availability"
                        className="mt-5 inline-flex h-8 items-center gap-2 rounded-lg bg-ink-strong px-3 text-caption font-semibold text-white">
                        <CalendarDays
                            aria-hidden="true"
                            strokeWidth={1.5}
                            className="size-4"
                        />
                        Set hours &amp; prices
                    </Link>
                </div>
                <div className="px-7 py-7">
                    <StepNumber value={2} />
                    <div className="mt-2.5 flex items-center gap-3">
                        <h3 className="font-heading text-lg leading-6 font-semibold tracking-heading text-ink-strong">
                            Let AI take brand calls
                        </h3>
                        <span className="flex h-5 items-center rounded-full bg-surface px-2.5 text-xs font-medium text-ink">
                            Optional
                        </span>
                    </div>
                    <p className="mt-2 text-sm leading-5 text-muted">
                        Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary.
                    </p>
                </div>
            </div>
        </section>
    );
}
