import { ChevronRight, Sparkles } from "lucide-react";
import Link from "next/link";

import { AI_AGENT_BRANDS } from "@/data/bookings";

function joinNames({ names }: { names: string[] }) {
    if (names.length <= 1) {
        return names.join("");
    }

    return `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
}

// "View all" goes to Brands & Work, the closest page to the agent's brand chats.
export default function AiAgentCard() {
    const brandLabel = AI_AGENT_BRANDS.length === 1 ? "1 brand" : `${AI_AGENT_BRANDS.length} brands`;

    return (
        <section className="flex items-center gap-3 rounded-xl border border-border bg-white py-3 pr-5 pl-4.25">
            <Sparkles
                aria-hidden="true"
                strokeWidth={1.5}
                className="size-4.5 shrink-0 text-ink"
            />
            <p className="flex-1 text-caption leading-4.25 font-medium text-ink-strong">
                Your AI agent spoke with {brandLabel} — {joinNames({ names: AI_AGENT_BRANDS })}
            </p>
            <Link
                href="/brands"
                className="flex shrink-0 items-center gap-1 text-caption font-semibold text-ink-strong">
                View all
                <ChevronRight
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="size-3.5"
                />
            </Link>
        </section>
    );
}
