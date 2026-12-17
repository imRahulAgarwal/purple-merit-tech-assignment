// The read-only email box with "Edit", shown at the top of every email step.
export default function EmailPill({ email, onEdit }: { email: string; onEdit: () => void }) {
    return (
        <div className="mt-6 flex h-14 items-center justify-between gap-4 rounded-lg bg-auth-surface-warm px-4">
            <span className="truncate text-base text-ink">{email}</span>
            <button
                type="button"
                onClick={onEdit}
                className="cursor-pointer text-base font-semibold text-ink-strong">
                Edit
            </button>
        </div>
    );
}
