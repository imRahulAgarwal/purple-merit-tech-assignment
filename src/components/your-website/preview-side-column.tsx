import { ChevronRight } from "lucide-react";

import { PREVIEW_EVENT, PREVIEW_SUBSCRIPTIONS } from "@/data/your-website";

// Right column of the website preview: the upcoming event card and the subscription plans.
export default function PreviewSideColumn() {
    return (
        <div className="flex w-69 shrink-0 flex-col gap-5.5">
            <div className="flex flex-col gap-2">
                <div className="relative flex h-64 flex-col justify-between overflow-hidden rounded-2xl bg-linear-to-br from-site-accent to-site-accent-dark p-4">
                    <span
                        aria-hidden="true"
                        className="absolute -top-32 -right-32 size-64 rounded-full bg-white/5"
                    />
                    <span className="relative flex h-5.25 items-center gap-1.5 self-start rounded-md bg-white/15 px-2 text-tiny font-semibold text-white uppercase">
                        <span className="size-1.5 rounded-full bg-site-live-dot" />
                        Upcoming event
                    </span>
                    <div className="relative flex flex-col gap-3.5">
                        <p className="max-w-52 text-lg leading-6 font-semibold text-white">{PREVIEW_EVENT.title}</p>
                        <div className="flex flex-col">
                            <p className="text-xs leading-4 text-white/70">{PREVIEW_EVENT.date}</p>
                            {/* Negative margin: the design draws the button over the lower half of the date. */}
                            <span className="-mt-2 flex h-7.5 items-center self-start rounded-md bg-white px-3 text-caption font-semibold text-ink-strong">
                                Set Reminder
                            </span>
                        </div>
                    </div>
                </div>
                <div
                    aria-hidden="true"
                    className="flex items-center justify-center gap-1.5">
                    <span className="h-1 w-4 rounded-full bg-ink-strong" />
                    <span className="size-1 rounded-full bg-border" />
                    <span className="size-1 rounded-full bg-border" />
                </div>
            </div>

            <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                    <p className="text-base leading-6 font-semibold text-ink">Subscriptions</p>
                    <span className="flex items-center gap-0.5 text-caption font-semibold text-ink-strong">
                        View all
                        <ChevronRight
                            aria-hidden="true"
                            strokeWidth={2}
                            className="size-3"
                        />
                    </span>
                </div>
                <ul className="flex flex-col gap-3">
                    {PREVIEW_SUBSCRIPTIONS.map((subscription) => {
                        return (
                            <li
                                key={subscription.name}
                                className="flex flex-col gap-2 rounded-2xl border border-border bg-auth-surface-warm px-4 pt-4 pb-5">
                                <div>
                                    <p className="text-base leading-6 font-semibold text-ink">{subscription.name}</p>
                                    <p className="flex items-baseline gap-1 text-2xl leading-7 font-semibold text-ink">
                                        {subscription.price}
                                        <span className="text-xs font-normal text-subtle">/mo</span>
                                    </p>
                                </div>
                                <p className="text-xs leading-4 text-muted">{subscription.description}</p>
                                <span className="flex h-11 items-center justify-center rounded-lg bg-site-accent text-base font-semibold text-white">
                                    Subscribe
                                </span>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
}
