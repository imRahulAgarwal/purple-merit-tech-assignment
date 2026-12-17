export default function LandingHero() {
    return (
        <main className="flex flex-col items-center gap-5 px-6 py-24 text-center">
            <p className="text-xs text-landing-eyebrow uppercase">Placeholder eyebrow text</p>
            <h1 className="text-center text-5xl font-bold text-landing-headline">Lo-Fi Dummy Headline Goes Here</h1>
            <p className="max-w-140 text-lg text-landing-text">
                Placeholder supporting copy for the dummy landing page. This text stands in for real messaging until
                content is finalized.
            </p>
            <div className="flex h-10.75 items-center gap-3">
                <button
                    type="button"
                    className="rounded bg-landing-button px-6 py-3 text-sm text-white">
                    Get Started
                </button>
                <button
                    type="button"
                    className="rounded border border-landing-button-border bg-white px-6 py-3 text-sm text-landing-button">
                    Learn More
                </button>
            </div>
            <div className="flex h-125 w-full max-w-250 items-center justify-center bg-landing-placeholder">
                <span className="text-sm text-landing-eyebrow uppercase">Image placeholder</span>
            </div>
        </main>
    );
}
