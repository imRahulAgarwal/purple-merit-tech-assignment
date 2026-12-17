"use client";

import Link from "next/link";

import { useNavigationGuard } from "@/providers/navigation-guard-provider";

type GuardedLinkProps = React.ComponentProps<typeof Link> & { href: string };

// A Link that asks the current page first, so unsaved changes are not lost by accident.
export default function GuardedLink({ href, onClick, ...rest }: GuardedLinkProps) {
    const { isNavigationBlocked } = useNavigationGuard();

    return (
        <Link
            href={href}
            onClick={(event) => {
                onClick?.(event);

                if (isNavigationBlocked(href)) {
                    event.preventDefault();
                }
            }}
            {...rest}
        />
    );
}
