import {
    BookOpen,
    CalendarDays,
    ChartColumn,
    Handshake,
    House,
    Images,
    MessageCircleMore,
    Wallet,
    Zap,
    type LucideIcon,
} from "lucide-react";

import type { NavIconName } from "@/data/dashboard";

const NAV_ICONS: Record<NavIconName, LucideIcon> = {
    home: House,
    bookings: CalendarDays,
    messages: MessageCircleMore,
    analytics: ChartColumn,
    brands: Handshake,
    dmAutomation: Zap,
    schedulingPosts: Images,
    wallet: Wallet,
    learn: BookOpen,
};

export default function NavIcon({ name, className = "" }: { name: NavIconName; className?: string }) {
    const Icon = NAV_ICONS[name];

    return (
        <Icon
            aria-hidden="true"
            strokeWidth={1.5}
            className={`size-4 shrink-0 ${className}`}
        />
    );
}
