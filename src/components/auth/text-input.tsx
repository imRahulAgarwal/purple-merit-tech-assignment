type TextInputProps = React.ComponentProps<"input"> & {
    variant?: "auth" | "profile";
    hasError?: boolean;
};

// Auth inputs have an 8px radius; profile inputs a 6px radius, as in the design.
const VARIANT_CLASS_NAMES = {
    auth: "rounded-lg",
    profile: "rounded-md",
};

export default function TextInput({
    variant = "auth",
    hasError = false,
    className = "",
    ...inputProps
}: TextInputProps) {
    const borderClassName = hasError ? "border-auth-error" : "border-border";

    return (
        <input
            aria-invalid={hasError}
            className={`h-14 w-full border bg-white px-4 text-base leading-6 text-ink outline-none placeholder:leading-6 placeholder:text-subtle ${VARIANT_CLASS_NAMES[variant]} ${borderClassName} ${className}`}
            {...inputProps}
        />
    );
}
