type ButtonAppearance = "dark" | "accent" | "greyed";

type PrimaryButtonProps = {
    type?: "button" | "submit";
    appearance?: ButtonAppearance;
    weight?: "semibold" | "medium" | "normal";
    disabled?: boolean;
    isLoading?: boolean;
    className?: string;
    onClick?: () => void;
    children: React.ReactNode;
};

/**
 * Picks the button colours. "greyed" is the profile step's blocked state after a photo error: mid-grey with
 * white text, unlike the light grey of an ordinary disabled button.
 */
function getColorClassName({ appearance, disabled }: { appearance: ButtonAppearance; disabled: boolean }) {
    if (appearance === "greyed") {
        return "cursor-not-allowed bg-auth-button-grey text-white";
    }

    if (disabled) {
        return "cursor-not-allowed bg-auth-disabled-bg text-auth-disabled-text";
    }

    if (appearance === "accent") {
        return "cursor-pointer bg-auth-accent text-white";
    }

    return "cursor-pointer bg-ink-strong text-white";
}

const WEIGHT_CLASS_NAMES = {
    semibold: "font-semibold",
    medium: "font-medium",
    normal: "font-normal",
};

/**
 * Full-width 48px button used on every step. No loading state is designed, so while a mock
 * request runs the button keeps its look and only stops accepting clicks.
 */
export default function PrimaryButton({
    type = "submit",
    appearance = "dark",
    weight = "semibold",
    disabled = false,
    isLoading = false,
    className = "",
    onClick,
    children,
}: PrimaryButtonProps) {
    const colorClassName = getColorClassName({ appearance, disabled });
    const weightClassName = WEIGHT_CLASS_NAMES[weight];

    return (
        <button
            type={type}
            disabled={disabled || appearance === "greyed"}
            aria-busy={isLoading}
            onClick={onClick}
            className={`h-12 w-full rounded-lg text-base leading-6 aria-busy:pointer-events-none ${colorClassName} ${weightClassName} ${className}`}>
            {children}
        </button>
    );
}
