type AuthCardProps = {
    size: "auth" | "profile";
    className?: string;
    children: React.ReactNode;
};

// Auth steps: 560 wide, Geist. Profile step: 440 wide, Inter.
const SIZE_CLASS_NAMES = {
    auth: "max-w-140 font-geist",
    profile: "max-w-110 font-sans",
};

export default function AuthCard({ size, className = "", children }: AuthCardProps) {
    return (
        <div
            className={`w-full rounded-3xl border border-border bg-white shadow-auth-card ${SIZE_CLASS_NAMES[size]} ${className}`}>
            {children}
        </div>
    );
}
