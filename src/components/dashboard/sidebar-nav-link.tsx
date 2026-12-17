"use client";

import GuardedLink from "@/components/dashboard/guarded-link";
import NavIcon from "@/components/dashboard/nav-icon";
import type { NavItem } from "@/data/dashboard";

type SidebarNavLinkProps = {
    item: NavItem;
    isActive: boolean;
};

export default function SidebarNavLink({ item, isActive }: SidebarNavLinkProps) {
    const stateClassName = isActive ? "border-border bg-white" : "border-transparent hover:bg-white/60";

    return (
        <GuardedLink
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={`flex h-11 items-center gap-2.5 rounded-control border pr-1.75 pl-2.5 text-base text-ink ${stateClassName}`}>
            <NavIcon
                name={item.icon}
                className={isActive ? "text-ink" : "text-muted"}
            />
            <span className="flex-1 truncate">{item.label}</span>
            {item.badgeCount === undefined ? null : (
                <span className="flex size-4 items-center justify-center rounded-full bg-badge text-tiny leading-none font-medium text-white">
                    {item.badgeCount}
                </span>
            )}
        </GuardedLink>
    );
}
