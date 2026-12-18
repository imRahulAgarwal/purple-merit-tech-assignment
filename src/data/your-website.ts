// Static values for the "Here's your website" page. Names, copy and colours are copied from the design.

export type SiteColorId = "purple" | "charcoal" | "orange" | "red";

export type SiteFontId = "geist" | "figtree" | "dmSans" | "urbanist";

export const SITE_COLORS: { id: SiteColorId; label: string; swatchClassName: string }[] = [
    { id: "purple", label: "Purple", swatchClassName: "bg-site-purple" },
    { id: "charcoal", label: "Charcoal", swatchClassName: "bg-site-charcoal" },
    { id: "orange", label: "Orange", swatchClassName: "bg-site-orange" },
    { id: "red", label: "Red", swatchClassName: "bg-site-red" },
];

export const SITE_FONTS: { id: SiteFontId; label: string; fontClassName: string }[] = [
    { id: "geist", label: "Geist", fontClassName: "font-geist" },
    { id: "figtree", label: "Figtree", fontClassName: "font-figtree" },
    { id: "dmSans", label: "DM Sans", fontClassName: "font-dm-sans" },
    { id: "urbanist", label: "Urbanist", fontClassName: "font-urbanist" },
];

export const DEFAULT_SITE_COLOR: SiteColorId = "purple";
export const DEFAULT_SITE_FONT: SiteFontId = "geist";

export const SITE_FEATURES = [
    "Post exclusive content for your subscribers",
    "Sell memberships & one-off unlocks",
    "Replace every other bio link with this one",
];

export const PREVIEW_URL = "creators.app/aanya";

export const PREVIEW_PROFILE = {
    name: "Maya Chen",
    bio: "Yoga teacher & wellness coach · slow living advocate. Sharing what’s helping me build a life that feels good, one mindful step at a time",
};

export const PREVIEW_HIGHLIGHTS = ["Yoga", "Recipes", "Studio", "Q&A", "Travel", "Tips"];

export const PREVIEW_FEED_FILTERS = ["All", "Members Only", "Public"];

export const PREVIEW_EVENT = {
    title: "Live Q&A: Building a Slow Morning Routine",
    date: "Sun, Aug 24 · 7:00 PM",
};

export const PREVIEW_SUBSCRIPTIONS = [
    { name: "Community", price: "₹199", description: "Community posts & Lives" },
    { name: "Inner Circle", price: "₹599", description: "Everything + 1:1 access" },
];
