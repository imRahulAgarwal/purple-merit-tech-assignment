export default function LandingHero() {
    return (
        <main className="flex flex-col items-center px-4 py-24 text-center">
            <p className="text-xs leading-4 tracking-landing-eyebrow text-landing-eyebrow uppercase">
                Placeholder eyebrow text
            </p>
            <h1 className="mt-4 max-w-170 text-5xl leading-tight font-bold text-landing-headline">
                Lo-Fi Dummy Headline Goes Here
            </h1>
            <p className="mt-5 max-w-170 text-lg leading-tight text-landing-text">
                Placeholder supporting copy for the dummy landing page. This text stands in for real messaging until
                content is finalized.
            </p>
            <div className="mt-4 flex items-center gap-3">
                <button
                    type="button"
                    className="h-10 w-32 rounded bg-landing-button text-base text-white">
                    Get Started
                </button>
                <button
                    type="button"
                    className="h-11 w-32 rounded border border-landing-button-border bg-white text-base text-landing-button">
                    Learn More
                </button>
            </div>
            <div className="mt-5 flex h-125 w-full max-w-250 items-center justify-center bg-landing-placeholder">
                <span className="text-caption text-landing-eyebrow uppercase">Image placeholder</span>
            </div>
        </main>
    );
}
