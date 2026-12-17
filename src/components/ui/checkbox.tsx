import { Check } from "lucide-react";

type CheckboxProps = {
    checked: boolean;
    disabled?: boolean;
    label: string;
    onChange?: () => void;
};

/*
 * A real checkbox input drawn as the design's 20px box. Disabled and checked shows a white box
 * with a light tick ("Same hours" in the copy popover). The label is for screen readers.
 */
export default function Checkbox({ checked, disabled = false, label, onChange }: CheckboxProps) {
    const boxClassName =
        checked && disabled === false
            ? "border-ink-strong bg-ink-strong text-white"
            : "border-border-warm bg-white text-disabled-option";

    return (
        <span className="relative flex size-5 shrink-0">
            <input
                type="checkbox"
                checked={checked}
                disabled={disabled}
                aria-label={label}
                onChange={onChange}
                className="peer absolute inset-0 m-0 cursor-pointer opacity-0 disabled:cursor-not-allowed"
            />
            <span
                aria-hidden="true"
                className={`pointer-events-none flex size-5 items-center justify-center rounded-box border-medium peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink-strong ${boxClassName}`}>
                {checked ? (
                    <Check
                        strokeWidth={2}
                        className="size-3"
                    />
                ) : null}
            </span>
        </span>
    );
}
