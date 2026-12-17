"use client";

import { useEffect } from "react";

/**
 * Calls onDismiss when the user presses Esc or clicks outside the element, while isOpen is true.
 * Used by the dropdowns and popovers, which are not native dialogs.
 */
export function useDismiss({
    ref,
    isOpen,
    onDismiss,
}: {
    ref: React.RefObject<HTMLElement | null>;
    isOpen: boolean;
    onDismiss: () => void;
}) {
    useEffect(() => {
        if (isOpen === false) {
            return;
        }

        function dismissOnOutsideClick(event: PointerEvent) {
            if (ref.current?.contains(event.target as Node) === false) {
                onDismiss();
            }
        }

        function dismissOnEscape(event: KeyboardEvent) {
            if (event.key === "Escape") {
                onDismiss();
            }
        }

        document.addEventListener("pointerdown", dismissOnOutsideClick);
        document.addEventListener("keydown", dismissOnEscape);

        return () => {
            document.removeEventListener("pointerdown", dismissOnOutsideClick);
            document.removeEventListener("keydown", dismissOnEscape);
        };
    }, [ref, isOpen, onDismiss]);
}
