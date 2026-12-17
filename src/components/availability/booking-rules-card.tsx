import SelectMenu from "@/components/ui/select-menu";
import { BOOKING_RULE_FIELDS, type BookingRules } from "@/data/bookings";

type BookingRulesCardProps = {
    bookingRules: BookingRules;
    onChange: (change: { rule: keyof BookingRules; value: number }) => void;
    onReset: () => void;
};

export default function BookingRulesCard({ bookingRules, onChange, onReset }: BookingRulesCardProps) {
    return (
        <section className="rounded-2xl border border-border p-5">
            <h2 className="font-heading text-base leading-6 font-semibold text-ink-strong">Booking rules</h2>
            <p className="mt-3 text-xs leading-4 text-muted">Recommended settings — most creators keep these.</p>
            <ul className="mt-4.5 flex flex-col gap-3.5">
                {BOOKING_RULE_FIELDS.map((field) => {
                    return (
                        <li
                            key={field.key}
                            className="flex items-center justify-between">
                            <span className="text-caption text-ink">{field.label}</span>
                            <SelectMenu
                                label={field.label}
                                value={bookingRules[field.key]}
                                options={field.options}
                                onChange={(value) => {
                                    onChange({ rule: field.key, value });
                                }}
                                triggerClassName="h-7.75 gap-2 rounded-lg bg-surface px-2.75 text-caption font-medium text-ink-strong"
                                menuClassName="right-0 left-auto w-47"
                            />
                        </li>
                    );
                })}
            </ul>
            <button
                type="button"
                onClick={onReset}
                className="mt-4 cursor-pointer text-caption font-semibold text-ink-strong">
                Reset to recommended
            </button>
        </section>
    );
}
