import { ImageIcon, Pin } from "lucide-react";

import { PREVIEW_FEED_FILTERS } from "@/data/your-website";

const POST_CLASS_NAME = "flex flex-col gap-2.5 border-b border-divider pb-5";
const TIME_CLASS_NAME = "text-xs leading-4 text-subtle";
const CAPTION_CLASS_NAME = "text-body leading-5.5 text-ink";

// Middle column of the website preview: filters and the post feed. Photos are grey blocks.
export default function PreviewFeed() {
    return (
        <div className="flex min-w-0 flex-1 flex-col gap-4.5">
            <div className="flex flex-col gap-3">
                <div className="flex gap-2">
                    {PREVIEW_FEED_FILTERS.map((filter, index) => {
                        const stateClassName =
                            index === 0 ? "bg-ink text-white" : "border border-border bg-white text-ink";

                        return (
                            <span
                                key={filter}
                                className={`flex h-8.5 items-center rounded-full px-3.5 text-caption font-medium ${stateClassName}`}>
                                {filter}
                            </span>
                        );
                    })}
                </div>
                <p className="text-sm leading-5 font-semibold text-ink">Recent</p>
            </div>

            <div className="flex flex-col gap-3.5">
                <div className={POST_CLASS_NAME}>
                    <div className="flex flex-col gap-3">
                        <p className="flex items-center gap-1 text-xs leading-4 font-semibold text-muted">
                            <Pin
                                aria-hidden="true"
                                strokeWidth={1.5}
                                className="size-3.5"
                            />
                            <span className="flex gap-1.5">
                                Pinned
                                <span className="font-normal text-subtle">1h ago</span>
                            </span>
                        </p>
                        <div className="flex h-77.5 gap-1 overflow-hidden rounded-2xl">
                            <ImageCell className="w-73 shrink-0" />
                            <div className="grid flex-1 grid-cols-2 gap-1">
                                <ImageCell />
                                <ImageCell />
                                <ImageCell />
                                <span className="flex items-center justify-center bg-site-image-more text-2xl font-semibold text-white">
                                    +3
                                </span>
                            </div>
                        </div>
                    </div>
                    <p className={CAPTION_CLASS_NAME}>Sunday market haul + what’s in my studio bag this week</p>
                </div>

                <div className={POST_CLASS_NAME}>
                    <p className={TIME_CLASS_NAME}>2h ago</p>
                    <div className="flex flex-col gap-2">
                        <p className="text-body leading-4.5 text-ink">
                            Three things I wish someone told me before my first year of teaching yoga: your body will
                            not look like your students’ bodies, rest is a practice not a reward, and the…
                        </p>
                        <p className="text-xs leading-4 font-semibold text-ink">see more</p>
                    </div>
                </div>

                <div className={POST_CLASS_NAME}>
                    <div className="flex flex-col gap-2">
                        <p className={TIME_CLASS_NAME}>5h ago</p>
                        <div className="flex h-77.5 gap-1 overflow-hidden rounded-2xl">
                            <ImageCell className="w-73 shrink-0" />
                            <div className="grid flex-1 grid-rows-2 gap-1">
                                <ImageCell />
                                <ImageCell />
                            </div>
                        </div>
                    </div>
                    <p className={CAPTION_CLASS_NAME}>Studio shoot</p>
                </div>

                {/* The design ends the feed at this timestamp. */}
                <p className={TIME_CLASS_NAME}>18h ago</p>
            </div>
        </div>
    );
}

function ImageCell({ className = "" }: { className?: string }) {
    return (
        <span className={`flex items-center justify-center bg-site-image ${className}`}>
            <ImageIcon
                aria-hidden="true"
                strokeWidth={1.5}
                className="size-5 text-landing-button"
            />
        </span>
    );
}
