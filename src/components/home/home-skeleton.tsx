const STAT_CARD_COUNT = 4;
const PANEL_COUNT = 2;
const PANEL_LINE_WIDTHS = ["w-[220px]", "w-[320px]", "w-[220px]", "w-[320px]", "w-[220px]"];

/*
 * Home has no real design yet: the screens show grey placeholder cards, so they are built
 * exactly as drawn. Hidden from screen readers because they carry no content.
 */
export default function HomeSkeleton() {
    return (
        <div aria-hidden="true">
            <div className="mt-5 grid grid-cols-4 gap-4">
                {Array.from({ length: STAT_CARD_COUNT }, (_, index) => {
                    return (
                        <div
                            key={index}
                            className="h-28 rounded-2xl border border-border p-5">
                            <div className="h-2.5 w-22 rounded-full bg-border-warm" />
                            <div className="mt-2.5 h-5 w-15 rounded-md bg-border" />
                        </div>
                    );
                })}
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4">
                {Array.from({ length: PANEL_COUNT }, (_, index) => {
                    return (
                        <div
                            key={index}
                            className="h-95 rounded-2xl border border-border p-5">
                            <div className="h-2.5 w-[320px] rounded-full bg-border-warm" />
                            <div className="mt-3 flex flex-col gap-3">
                                {PANEL_LINE_WIDTHS.map((widthClassName, lineIndex) => {
                                    return (
                                        <div
                                            key={lineIndex}
                                            className={`h-2.5 rounded-full bg-border ${widthClassName}`}
                                        />
                                    );
                                })}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
