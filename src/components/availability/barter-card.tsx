// Read-only. Barter eligibility comes from the Instagram follower count, which this mock does not have.
export default function BarterCard() {
    return (
        <section className="rounded-2xl border border-border p-5">
            <h2 className="font-heading text-base leading-6 font-semibold text-ink-strong">Barter collaborations</h2>
            <p className="mt-2 text-xs leading-4 text-muted">
                Whether brands can offer you a product-exchange deal instead of a paid one — based on your Instagram
                follower count.
            </p>
            <p className="mt-3.5 flex items-start gap-2 text-caption leading-4.5 font-semibold text-ink-strong">
                <span
                    aria-hidden="true"
                    className="mt-1.5 size-2 shrink-0 rounded-full bg-ink-strong"
                />
                Available to you — under 10,000 Instagram followers
            </p>
            <p className="mt-3.5 text-xs leading-4 text-muted">
                AI never takes a barter call, even if your AI agent is on. You’ll handle those yourself.
            </p>
        </section>
    );
}
