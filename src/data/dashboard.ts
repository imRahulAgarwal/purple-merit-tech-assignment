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
    // "#" for pages that have no design. Those render as a plain placeholder link.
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
            { label: "Messages", href: "#", icon: "messages" },
            { label: "Analytics", href: "#", icon: "analytics" },
        ],
    },
    {
        label: "Main",
        items: [
            { label: "Brands & Work", href: "#", icon: "brands", badgeCount: 3 },
            { label: "DM Automation", href: "#", icon: "dmAutomation" },
            { label: "Scheduling Posts", href: "#", icon: "schedulingPosts" },
        ],
    },
    {
        label: "More",
        items: [
            { label: "Wallet & Earnings", href: "#", icon: "wallet" },
            { label: "Learn & Earn", href: "#", icon: "learn" },
        ],
    },
];
