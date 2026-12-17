import { ArrowLeft } from "lucide-react";

export default function BackButton({ onClick }: { onClick: () => void }) {
    return (
        <button
            type="button"
            aria-label="Back"
            onClick={onClick}
            className="flex size-4 cursor-pointer items-center justify-center text-muted">
            <ArrowLeft
                aria-hidden="true"
                className="size-4"
                strokeWidth={1.75}
            />
        </button>
    );
}
