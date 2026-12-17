type ButtonVariant = "primary" | "secondary" | "danger" | "dangerOutline" | "loading";
type ButtonSize = "md" | "sm" | "custom";

type ButtonProps = {
    variant?: ButtonVariant;
    size?: ButtonSize;
    type?: "button" | "submit";
    disabled?: boolean;
    className?: string;
    onClick?: () => void;
    children: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type" | "onClick" | "className" | "disabled" | "children">;

const VARIANT_CLASS_NAMES: Record<ButtonVariant, string> = {
    primary: "bg-ink-strong text-white",
    secondary: "border border-border bg-white text-ink-strong",
    danger: "bg-danger text-white",
    dangerOutline: "border border-danger bg-white text-danger",
    loading: "pointer-events-none bg-ink text-white",
};

const SIZE_CLASS_NAMES: Record<ButtonSize, string> = {
    md: "h-10 rounded-lg px-4 text-sm",
    sm: "h-8.25 rounded-lg px-3 text-caption leading-4.75",
    // No defaults: className sets the height, padding, radius and text size, so nothing has to be overridden.
    custom: "",
};

/**
 * Dashboard button. Disabled buttons use the design's warm grey (bg disabled-bg, text
 * disabled-text) whatever their variant. Width comes from the content unless className sets it.
 */
export default function Button({
    variant = "primary",
    size = "md",
    type = "button",
    disabled = false,
    className = "",
    onClick,
    children,
    ...rest
}: ButtonProps) {
    const colorClassName = disabled
        ? "cursor-not-allowed border-0 bg-disabled-bg text-disabled-text"
        : `cursor-pointer ${VARIANT_CLASS_NAMES[variant]}`;

    return (
        <button
            type={type}
            disabled={disabled}
            onClick={onClick}
            className={`inline-flex shrink-0 items-center justify-center gap-2 font-semibold whitespace-nowrap ${SIZE_CLASS_NAMES[size]} ${colorClassName} ${className}`}
            {...rest}>
            {children}
        </button>
    );
}
