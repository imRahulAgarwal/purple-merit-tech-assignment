"use client";

import { useEffect, useRef } from "react";

type AuthDialogProps = {
    isOpen: boolean;
    canClose: boolean;
    onClose: () => void;
    backdropClassName: string;
    layoutClassName: string;
    labelledBy?: string;
    focusKey?: string;
    children: React.ReactNode;
};

/**
 * Native <dialog> shown with showModal(), so the browser handles the top layer, inert background
 * and focus containment. No close button is designed: Esc and clicking outside the card close it
 * only when canClose is true.
 */
export default function AuthDialog({
    isOpen,
    canClose,
    onClose,
    backdropClassName,
    layoutClassName,
    labelledBy,
    focusKey,
    children,
}: AuthDialogProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const layoutRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;

        if (dialog === null) {
            return;
        }

        if (isOpen && dialog.open === false) {
            dialog.showModal();
        }

        if (isOpen === false && dialog.open) {
            dialog.close();
        }
    }, [isOpen]);

    /*
     * React's autoFocus runs before showModal(), so the browser would focus the first button in the
     * card instead. Focus is set here after opening and whenever focusKey (the visible step) changes:
     * the visible [data-autofocus] field, or the dialog itself when the content has none.
     */
    useEffect(() => {
        const dialog = dialogRef.current;

        if (dialog === null || isOpen === false) {
            return;
        }

        const fields = [...dialog.querySelectorAll<HTMLElement>("[data-autofocus]")];
        const visibleField = fields.find((field) => {
            return field.getClientRects().length > 0;
        });

        (visibleField ?? dialog).focus();
    }, [isOpen, focusKey]);

    function handleCancel(event: React.SyntheticEvent<HTMLDialogElement>) {
        event.preventDefault();

        if (canClose) {
            onClose();
        }
    }

    function handleClick(event: React.MouseEvent<HTMLDialogElement>) {
        const isOutsideCard = event.target === dialogRef.current || event.target === layoutRef.current;

        if (isOutsideCard && canClose) {
            onClose();
        }
    }

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby={labelledBy}
            tabIndex={-1}
            onCancel={handleCancel}
            onClick={handleClick}
            className={`fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-y-auto bg-transparent p-0 outline-none ${backdropClassName}`}>
            <div
                ref={layoutRef}
                className={`flex min-h-full justify-center px-4 ${layoutClassName}`}>
                {children}
            </div>
        </dialog>
    );
}
