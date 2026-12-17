type PillVariant = "warning" | "success" | "danger" | "neutral";
type PillSize = "sm" | "md";

type PillProps = {
    variant: PillVariant;
    size?: PillSize;
    icon?: React.ReactNode;
    className?: string;
    children: React.ReactNode;
};

const VARIANT_CLASS_NAMES: Record<PillVariant, string> = {
    warning: "bg-warning-bg text-warning",
    success: "bg-success-bg text-success",
    danger: "bg-danger-bg text-danger-text",
    neutral: "bg-surface text-ink",
};

const SIZE_CLASS_NAMES: Record<PillSize, string> = {
    sm: "h-5.5 px-2.5",
    md: "h-7 px-3",
};

export default function Pill({ variant, size = "sm", icon, className = "", children }: PillProps) {
    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-full text-xs font-medium whitespace-nowrap ${SIZE_CLASS_NAMES[size]} ${VARIANT_CLASS_NAMES[variant]} ${className}`}>
            {icon}
            {children}
        </span>
    );
}
