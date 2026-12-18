import { Send } from "lucide-react";

import PreviewFeed from "@/components/your-website/preview-feed";
import PreviewProfileColumn from "@/components/your-website/preview-profile-column";
import PreviewSideColumn from "@/components/your-website/preview-side-column";
import { PREVIEW_URL, type SiteColorId } from "@/data/your-website";

type SitePreviewProps = {
    colorId: SiteColorId;
    fontClassName: string;
};

/*
 * Browser-window mock of the creator's site. The page inside is written at full size and zoomed to
 * 60% (see .site-preview-zoom), so its numbers read like a normal page. Nothing inside is interactive.
 */
export default function SitePreview({ colorId, fontClassName }: SitePreviewProps) {
    return (
        <figure
            aria-label="Preview of your website"
            className="flex h-190.5 w-200 shrink-0 flex-col overflow-hidden rounded-xl border border-border bg-white shadow-website-card">
            <div className="flex h-10.75 shrink-0 items-center gap-2 bg-auth-surface-warm px-4">
                <span className="size-2 rounded-full bg-site-scrollbar-track" />
                <span className="size-2 rounded-full bg-site-scrollbar-track" />
                <span className="size-2 rounded-full bg-site-scrollbar-track" />
                <span className="flex h-6 items-center rounded-full bg-white px-3 text-caption text-muted">
                    {PREVIEW_URL}
                </span>
            </div>

            <div
                tabIndex={0}
                className="site-preview-scroll min-h-0 flex-1 overflow-y-auto bg-site-page">
                <div
                    data-site-color={colorId}
                    className={`site-preview-zoom ${fontClassName}`}>
                    <div className="flex h-16 items-center justify-between border-b border-border bg-white px-9">
                        <div className="flex items-center gap-8">
                            <span className="border-b-2 border-ink pt-1 text-sm leading-5 font-medium text-ink">
                                Home
                            </span>
                            <span className="text-sm leading-5 font-medium text-muted">Exclusive</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-5.5">
                                <span className="text-sm leading-5 font-medium text-ink">Log In</span>
                                <span className="flex h-11 items-center rounded-lg bg-site-accent px-5.5 text-sm font-semibold text-white">
                                    Join
                                </span>
                            </div>
                            <span className="flex size-7.5 items-center justify-center rounded-full border border-border bg-auth-surface-social text-muted">
                                <Send
                                    aria-hidden="true"
                                    strokeWidth={1.5}
                                    className="size-4"
                                />
                            </span>
                        </div>
                    </div>
                    <div className="mx-auto flex w-293 gap-5 py-12">
                        <PreviewProfileColumn />
                        <PreviewFeed />
                        <PreviewSideColumn />
                    </div>
                </div>
            </div>
        </figure>
    );
}
