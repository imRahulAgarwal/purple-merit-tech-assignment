import { TriangleAlert } from "lucide-react";

type ErrorMessageProps = {
    id: string;
    message: string;
};

/*
 * Error row: dark warning icon + red text. The design sets error text in Inter 12px on every card.
 * The longest message (weak password) fills the 464px column almost exactly, so on wider screens
 * it is kept on one line as in the design; on phones it wraps.
 */
export default function ErrorMessage({ id, message }: ErrorMessageProps) {
    return (
        <p
            id={id}
            role="alert"
            className="flex items-center gap-1.5 font-sans text-xs leading-auto text-auth-error sm:whitespace-nowrap">
            <TriangleAlert
                aria-hidden="true"
                className="size-4 shrink-0 text-ink"
            />
            {message}
        </p>
    );
}
