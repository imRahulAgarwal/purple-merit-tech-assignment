import { BadgeCheck, ChevronDown } from "lucide-react";

import { PREVIEW_HIGHLIGHTS, PREVIEW_PROFILE } from "@/data/your-website";

/*
 * Left column of the website preview. The cover photo and avatar are grey blocks until the real
 * photos are supplied. The buttons sit on the card's bottom edge, so the card clips their lower corners.
 */
export default function PreviewProfileColumn() {
    return (
        <div className="flex w-88 shrink-0 flex-col gap-6">
            <div className="flex flex-col items-center gap-3.5 overflow-hidden rounded-2xl bg-auth-surface-warm">
                <div className="flex w-full flex-col items-center">
                    <div className="h-91.5 w-full rounded-2xl bg-site-image" />
                    {/* Negative margin: the avatar overlaps the cover photo by half its height. */}
                    <div className="-mt-12 flex flex-col items-center gap-2">
                        <div className="size-24 rounded-full border-3 border-site-accent bg-auth-avatar" />
                        <p className="flex items-center gap-1.5 text-xl leading-7 font-semibold text-ink">
                            {PREVIEW_PROFILE.name}
                            <BadgeCheck
                                aria-hidden="true"
                                strokeWidth={1.5}
                                className="size-4 text-muted"
                            />
                        </p>
                    </div>
                </div>
                <div className="flex w-full flex-col items-center gap-3 px-5">
                    <p className="text-center text-caption leading-4.25 text-muted">
                        {PREVIEW_PROFILE.bio} <span className="font-semibold text-site-accent">see more</span>
                    </p>
                    <div className="grid w-full grid-cols-2 gap-2.5">
                        <span className="flex h-11 items-center justify-center rounded-lg bg-site-accent text-base font-semibold text-white">
                            Send Enquiry
                        </span>
                        <span className="flex h-11 items-center justify-center gap-2 rounded-lg border border-border bg-white text-base font-semibold text-ink">
                            Connect
                            <ChevronDown
                                aria-hidden="true"
                                strokeWidth={1.5}
                                className="size-4"
                            />
                        </span>
                    </div>
                </div>
            </div>

            <div className="flex flex-col gap-4 overflow-hidden rounded-2xl bg-site-highlights py-2 pl-3">
                <p className="text-base leading-6 font-semibold text-ink">Highlights</p>
                <ul className="flex gap-2.5">
                    {PREVIEW_HIGHLIGHTS.map((highlight) => {
                        return (
                            <li
                                key={highlight}
                                className="flex w-13 shrink-0 flex-col items-center gap-1.5">
                                <span className="auth-logo-pattern size-13 rounded-xl" />
                                <span className="text-micro leading-3.5 text-ink">{highlight}</span>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
}
