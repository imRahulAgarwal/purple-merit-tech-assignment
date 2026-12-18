/*
 * The headline box is 760px wide in Figma, which wraps "Here" onto a second line. Browsers draw this
 * Inter about 5% narrower than Figma at 48px, so the full headline (745px) would fit in 760px on one
 * line. 680px keeps the design's line break.
 */
export default function LandingHero() {
    return (
        <main className="flex flex-col items-center gap-5 px-6 py-24 text-center">
            <p className="text-xs leading-auto tracking-landing-eyebrow text-landing-eyebrow uppercase">
                Placeholder eyebrow text
            </p>
            <h1 className="max-w-170 text-center text-5xl leading-auto font-bold text-landing-headline">
                Lo-Fi Dummy Headline Goes Here
            </h1>
            <p className="max-w-140 text-lg leading-auto text-landing-text">
                Placeholder supporting copy for the dummy landing page. This text stands in for real messaging until
                content is finalized.
            </p>
            <div className="flex h-10.75 items-center gap-3">
                <button
                    type="button"
                    className="rounded bg-landing-button px-6 py-3 text-sm leading-auto text-white">
                    Get Started
                </button>
                <button
                    type="button"
                    className="rounded border border-landing-button-border bg-white px-6 py-3 text-sm leading-auto text-landing-button">
                    Learn More
                </button>
            </div>
            <div className="flex h-125 w-full max-w-250 items-center justify-center bg-landing-placeholder">
                <span className="text-sm leading-auto text-landing-eyebrow uppercase">Image placeholder</span>
            </div>
        </main>
    );
}
