"use client";

import { CreditCard, ImageIcon, Link as LinkIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import CustomizePanel from "@/components/your-website/customize-panel";
import SitePreview from "@/components/your-website/site-preview";
import {
    DEFAULT_SITE_COLOR,
    DEFAULT_SITE_FONT,
    SITE_FEATURES,
    SITE_FONTS,
    type SiteColorId,
    type SiteFontId,
} from "@/data/your-website";

const FEATURE_ICONS = [ImageIcon, CreditCard, LinkIcon];

/*
 * Shown after sign-in or sign-up. The page is laid out on the design's 1440px frame and scrolls
 * sideways below that, like the dashboard. "Complete Building the Website" has no designed next step,
 * so it does nothing yet.
 */
export default function YourWebsitePage() {
    const [colorId, setColorId] = useState<SiteColorId>(DEFAULT_SITE_COLOR);
    const [fontId, setFontId] = useState<SiteFontId>(DEFAULT_SITE_FONT);
    const selectedFont = SITE_FONTS.find((font) => {
        return font.id === fontId;
    });

    return (
        <main className="mx-auto flex w-360 flex-col gap-10 px-12 pt-10 pb-40">
            <div className="flex flex-col gap-0.5">
                <h1 className="text-center text-3xl leading-9 font-bold text-ink">Here&apos;s your website</h1>
                <p className="text-center text-body leading-5.5 text-muted">
                    Preview and customize the look — you can always change this later.
                </p>
            </div>

            <div className="flex flex-col gap-10.5">
                <div className="flex gap-6">
                    <SitePreview
                        colorId={colorId}
                        fontClassName={selectedFont?.fontClassName ?? ""}
                    />
                    <div className="flex w-128 shrink-0 flex-col gap-3.25 pt-1">
                        <CustomizePanel
                            colorId={colorId}
                            fontId={fontId}
                            onColorChange={setColorId}
                            onFontChange={setFontId}
                        />
                        <ul className="flex flex-col gap-4.75 rounded-2xl border border-border bg-white px-7 pt-6 pb-9 shadow-website-card">
                            {SITE_FEATURES.map((feature, index) => {
                                const FeatureIcon = FEATURE_ICONS[index];
                                return (
                                    <li
                                        key={feature}
                                        className="flex items-center gap-3 text-base leading-6 text-muted">
                                        <FeatureIcon
                                            aria-hidden="true"
                                            strokeWidth={1.5}
                                            className="size-4.5 shrink-0 text-ink"
                                        />
                                        {feature}
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>
                <div className="flex gap-4.5">
                    <button
                        type="button"
                        className="h-16 w-69.5 cursor-pointer rounded-md bg-auth-accent text-base font-medium text-white">
                        Complete Building the Website
                    </button>
                    <Link
                        href="/home"
                        className="flex h-16 w-54 items-center justify-center rounded-md border border-border bg-auth-surface-social text-base font-medium text-ink">
                        Skip to Dashboard
                    </Link>
                </div>
            </div>
        </main>
    );
}
