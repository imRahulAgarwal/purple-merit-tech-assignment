const NAV_ITEMS = ["Nav 1", "Nav 2", "Nav 3", "Nav 4"];

// Header of the placeholder landing page. The nav has a white background in the design.
export default function LandingHeader({ onOpenAuth }: { onOpenAuth: () => void }) {
    return (
        <header className="flex h-16 items-center bg-landing-header px-6">
            <div
                aria-label="Logo"
                role="img"
                className="h-6 w-28 shrink-0 bg-landing-logo"
            />
            <nav
                aria-label="Main"
                className="ml-70 hidden bg-white lg:block">
                <ul className="flex gap-8 text-sm leading-4 text-landing-text">
                    {NAV_ITEMS.map((item) => {
                        return <li key={item}>{item}</li>;
                    })}
                </ul>
            </nav>
            <div className="ml-auto flex items-center gap-6">
                <button
                    type="button"
                    onClick={onOpenAuth}
                    className="cursor-pointer text-sm text-black">
                    Sign In
                </button>
                <button
                    type="button"
                    onClick={onOpenAuth}
                    className="h-8 w-36 cursor-pointer rounded bg-landing-cta text-sm text-white">
                    Join as a Creator
                </button>
            </div>
        </header>
    );
}
