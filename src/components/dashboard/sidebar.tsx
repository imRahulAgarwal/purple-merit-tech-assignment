"use client";

import { ChevronDown, ChevronRight, ChevronUp } from "lucide-react";
import { usePathname } from "next/navigation";

import SidebarNavLink from "@/components/dashboard/sidebar-nav-link";
import { DASHBOARD_USER, NAV_SECTIONS } from "@/data/dashboard";

function isActiveLink({ pathname, href }: { pathname: string; href: string }) {
    return pathname === href || pathname.startsWith(`${href}/`);
}

/*
 * Fixed 265px column (264 + the 1px right border). Seven blocks 20px apart, as in the design: logo,
 * website, the three nav sections, an empty block that takes the spare height, and the account card.
 */
export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="sticky top-0 flex h-dvh w-66 shrink-0 flex-col gap-5 overflow-y-auto border border-frame bg-surface px-5 py-6">
            <div className="flex h-6 items-center gap-2">
                <span
                    aria-hidden="true"
                    className="size-6 rounded-md bg-ink-strong"
                />
                <span className="font-heading text-base leading-6 font-semibold text-ink">Creators.app</span>
            </div>

            <div className="flex flex-col gap-2.5">
                <p className="text-xs leading-6 text-subtle uppercase">Your website</p>
                <a
                    href="#"
                    className="flex h-14 items-center gap-3 rounded-xl border border-border bg-white px-3">
                    <span className="flex size-8 items-center justify-center rounded-full bg-avatar-dark text-caption font-medium text-white">
                        {DASHBOARD_USER.websiteInitials}
                    </span>
                    <span className="flex-1 text-sm text-ink">{DASHBOARD_USER.websiteUrl}</span>
                    <ChevronRight
                        aria-hidden="true"
                        strokeWidth={1.5}
                        className="-mr-2 size-5 text-ink"
                    />
                </a>
            </div>

            {/* "contents" lets each nav section be one of the sidebar's 20px-spaced blocks. */}
            <nav
                aria-label="Main"
                className="contents">
                {NAV_SECTIONS.map((section) => {
                    return (
                        <div
                            key={section.label}
                            className="flex flex-col gap-0.5">
                            <p className="pl-3 text-xs leading-6 text-subtle uppercase">{section.label}</p>
                            <ul className="flex flex-col">
                                {section.items.map((item) => {
                                    return (
                                        <li key={item.label}>
                                            <SidebarNavLink
                                                item={item}
                                                isActive={isActiveLink({ pathname, href: item.href })}
                                            />
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    );
                })}
            </nav>

            <div
                aria-hidden="true"
                className="flex-1"
            />

            <button
                type="button"
                className="flex h-16 shrink-0 items-center gap-2.5 rounded-xl border border-border bg-white px-3 text-left">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-avatar-dark text-caption font-medium text-white">
                    {DASHBOARD_USER.accountInitials}
                </span>
                <span className="min-w-0 flex-1">
                    <span className="block truncate text-body leading-5 font-medium text-ink">
                        {DASHBOARD_USER.accountName}
                    </span>
                    <span className="block overflow-hidden text-caption leading-5 whitespace-nowrap text-subtle">
                        {DASHBOARD_USER.accountEmail}
                    </span>
                </span>
                <span
                    aria-hidden="true"
                    className="-mr-3 flex shrink-0 flex-col text-ink">
                    <ChevronUp
                        strokeWidth={1.5}
                        className="size-5"
                    />
                    <ChevronDown
                        strokeWidth={1.5}
                        className="-mt-px size-5"
                    />
                </span>
            </button>
        </aside>
    );
}
