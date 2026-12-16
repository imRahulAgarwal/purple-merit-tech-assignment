type AuthCardProps = {
    size: "auth" | "profile";
    className?: string;
    children: React.ReactNode;
};

// Auth steps: 560 wide, Geist. Profile step: 440 wide, Inter.
const SIZE_CLASS_NAMES = {
    auth: "max-w-[560px] font-geist",
    profile: "max-w-[440px] font-sans",
};

export default function AuthCard({ size, className = "", children }: AuthCardProps) {
    return (
        <div
            className={`w-full rounded-3xl border border-border bg-white shadow-[0_8px_24px_rgba(24,23,29,0.08)] ${SIZE_CLASS_NAMES[size]} ${className}`}>
            {children}
        </div>
    );
}
