// Static values for the dashboard shell (sidebar and Home). The names and links are copied from the design.

export const DASHBOARD_USER = {
    firstName: "Aanya",
    websiteInitials: "AK",
    websiteUrl: "creators.app/aanya",
    accountInitials: "KD",
    accountName: "Karina Dang",
    accountEmail: "karinadang.design@gmail.com",
} as const;

export type NavIconName =
    "home" | "bookings" | "messages" | "analytics" | "brands" | "dmAutomation" | "schedulingPosts" | "wallet" | "learn";

export type NavItem = {
    label: string;
    href: string;
    icon: NavIconName;
    badgeCount?: number;
};

export type NavSection = {
    label: string;
    items: NavItem[];
};

export const NAV_SECTIONS: NavSection[] = [
    {
        label: "Overview",
        items: [
            { label: "Home", href: "/home", icon: "home" },
            { label: "Bookings", href: "/bookings", icon: "bookings" },
            { label: "Messages", href: "/messages", icon: "messages" },
            { label: "Analytics", href: "/analytics", icon: "analytics" },
        ],
    },
    {
        label: "Main",
        items: [
            { label: "Brands & Work", href: "/brands", icon: "brands", badgeCount: 3 },
            { label: "DM Automation", href: "/dm-automation", icon: "dmAutomation" },
            { label: "Scheduling Posts", href: "/scheduling-posts", icon: "schedulingPosts" },
        ],
    },
    {
        label: "More",
        items: [
            { label: "Wallet & Earnings", href: "/wallet", icon: "wallet" },
            { label: "Learn & Earn", href: "/learn", icon: "learn" },
        ],
    },
];

// Pages in the sidebar that have no design yet. Each one shows a "Coming soon" page.
export const COMING_SOON_PAGES: Record<string, string> = {
    messages: "Messages",
    analytics: "Analytics",
    brands: "Brands & Work",
    "dm-automation": "DM Automation",
    "scheduling-posts": "Scheduling Posts",
    wallet: "Wallet & Earnings",
    learn: "Learn & Earn",
};
