"use client";

import GuardedLink from "@/components/dashboard/guarded-link";
import NavIcon from "@/components/dashboard/nav-icon";
import type { NavItem } from "@/data/dashboard";

type SidebarNavLinkProps = {
    item: NavItem;
    isActive: boolean;
};

export default function SidebarNavLink({ item, isActive }: SidebarNavLinkProps) {
    // The design leaves 1px above and below the active link, so that row takes 46px instead of 44px.
    const stateClassName = isActive ? "my-px border-border bg-white" : "border-transparent hover:bg-white/60";
    const className = `flex items-center gap-2.5 rounded-lg border px-2.5 py-sidebar-link-y text-base leading-6 text-ink ${stateClassName}`;
    const content = (
        <>
            <NavIcon name={item.icon} />
            <span className="flex-1 truncate">{item.label}</span>
            {item.badgeCount === undefined ? null : (
                <span className="flex size-4 items-center justify-center rounded-full bg-badge text-xs leading-none font-medium text-white">
                    {item.badgeCount}
                </span>
            )}
        </>
    );

    // Pages with no design are placeholder links: they do not navigate, so the unsaved-changes guard is not needed.
    if (item.href === "#") {
        return (
            <a
                href="#"
                className={className}>
                {content}
            </a>
        );
    }

    return (
        <GuardedLink
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={className}>
            {content}
        </GuardedLink>
    );
}
