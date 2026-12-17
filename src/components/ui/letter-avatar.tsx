type AvatarSize = "sm" | "md" | "lg";

type LetterAvatarProps = {
    name: string;
    size?: AvatarSize;
    isOnDark?: boolean;
};

const SIZE_CLASS_NAMES: Record<AvatarSize, string> = {
    sm: "size-6 text-caption",
    md: "size-10 text-base",
    lg: "size-13 text-lg",
};

// Circle with the first letter of the name. The design has no profile photos for fans.
export default function LetterAvatar({ name, size = "sm", isOnDark = false }: LetterAvatarProps) {
    const colorClassName = isOnDark ? "bg-dark-raised text-white" : "bg-surface text-ink";

    return (
        <span
            aria-hidden="true"
            className={`flex shrink-0 items-center justify-center rounded-full font-semibold ${SIZE_CLASS_NAMES[size]} ${colorClassName}`}>
            {name.charAt(0).toUpperCase()}
        </span>
    );
}
