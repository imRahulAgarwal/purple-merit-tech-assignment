const NAV_ITEMS = ["Nav 1", "Nav 2", "Nav 3", "Nav 4"];

// Header of the placeholder landing page. The nav has a white background in the design.
export default function LandingHeader({ onOpenAuth }: { onOpenAuth: () => void }) {
    return (
        <header className="flex h-16 items-center justify-between bg-landing-header px-6 py-4">
            <div
                aria-label="Logo"
                role="img"
                className="h-6 w-27.5 shrink-0 bg-landing-logo"
            />

            <nav
                aria-label="Main"
                className="hidden bg-white lg:block">
                <ul className="flex gap-8 text-sm leading-auto text-landing-text">
                    {NAV_ITEMS.map((item) => {
                        return <li key={item}>{item}</li>;
                    })}
                </ul>
            </nav>

            <div className="flex items-center gap-6">
                <button
                    type="button"
                    onClick={onOpenAuth}
                    className="w-74.5 cursor-pointer text-right text-sm leading-auto text-auth-sign-in">
                    Sign In
                </button>
                <button
                    type="button"
                    onClick={onOpenAuth}
                    className="flex h-8.25 cursor-pointer items-center justify-center rounded bg-landing-cta px-4 py-2 text-sm leading-auto text-white">
                    Join as a Creator
                </button>
            </div>
        </header>
    );
}
