import { SITE_COLORS, SITE_FONTS, type SiteColorId, type SiteFontId } from "@/data/your-website";

type CustomizePanelProps = {
    colorId: SiteColorId;
    fontId: SiteFontId;
    onColorChange: (colorId: SiteColorId) => void;
    onFontChange: (fontId: SiteFontId) => void;
};

const LEGEND_CLASS_NAME = "text-caption leading-5 font-medium text-muted";

/*
 * "Make it yours" card. Colour and font are native radio groups, so arrow keys move the choice.
 * Each font row shows its "Aa" sample in that font.
 */
export default function CustomizePanel({ colorId, fontId, onColorChange, onFontChange }: CustomizePanelProps) {
    return (
        <section className="flex flex-1 flex-col gap-5 rounded-2xl border border-border bg-white px-7 pt-6 shadow-website-card">
            <div className="flex flex-col gap-5.5">
                <h2 className="text-xl leading-7 font-bold text-ink">Make it yours</h2>
                <p className="text-caption leading-5 text-muted">
                    Pick a look for your site. You can change this anytime.
                </p>
            </div>

            <div
                role="radiogroup"
                aria-labelledby="site-color-label"
                className="flex flex-col gap-5.5">
                <p
                    id="site-color-label"
                    className={LEGEND_CLASS_NAME}>
                    Color
                </p>
                <div className="flex gap-4">
                    {SITE_COLORS.map((color) => {
                        return (
                            <label
                                key={color.id}
                                className="flex w-12 cursor-pointer flex-col items-center gap-0.5">
                                <input
                                    type="radio"
                                    name="site-color"
                                    value={color.id}
                                    checked={colorId === color.id}
                                    onChange={() => {
                                        onColorChange(color.id);
                                    }}
                                    className="peer sr-only"
                                />
                                <span className="flex size-12 items-center justify-center rounded-full border-2 border-transparent peer-checked:border-ink-digit peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink">
                                    <span className={`size-9 rounded-full ${color.swatchClassName}`} />
                                </span>
                                <span className="text-tiny leading-5 whitespace-nowrap text-subtle">{color.label}</span>
                            </label>
                        );
                    })}
                </div>
            </div>

            <div
                role="radiogroup"
                aria-labelledby="site-font-label"
                className="flex flex-col gap-6">
                <p
                    id="site-font-label"
                    className={LEGEND_CLASS_NAME}>
                    Font
                </p>
                <div className="flex flex-col gap-2.5">
                    {SITE_FONTS.map((font) => {
                        return (
                            <label
                                key={font.id}
                                className="flex h-11 cursor-pointer items-center gap-3 rounded-control border border-border bg-auth-surface-warm px-4 has-checked:border-medium has-checked:border-ink-digit has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink">
                                <input
                                    type="radio"
                                    name="site-font"
                                    value={font.id}
                                    checked={fontId === font.id}
                                    onChange={() => {
                                        onFontChange(font.id);
                                    }}
                                    className="sr-only"
                                />
                                <span
                                    aria-hidden="true"
                                    className={`text-lg leading-7 text-ink ${font.fontClassName}`}>
                                    Aa
                                </span>
                                <span className="text-caption leading-5 text-ink">{font.label}</span>
                            </label>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
