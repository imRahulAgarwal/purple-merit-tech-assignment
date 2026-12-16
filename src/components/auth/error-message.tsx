import { TriangleAlert } from "lucide-react";

type ErrorMessageProps = {
    id: string;
    message: string;
    className?: string;
};

/*
 * Error row: dark warning icon + red text. The design sets error text in Inter 12px on every card.
 * The longest message (weak password) fills the 464px column almost exactly, so on wider screens
 * it is kept on one line as in the design; on phones it wraps.
 */
export default function ErrorMessage({ id, message, className = "" }: ErrorMessageProps) {
    return (
        <p
            id={id}
            role="alert"
            className={`flex items-center gap-1.5 font-sans text-xs leading-5 text-auth-error sm:whitespace-nowrap ${className}`}>
            <TriangleAlert
                aria-hidden="true"
                className="size-3.5 shrink-0 text-ink"
            />
            {message}
        </p>
    );
}
