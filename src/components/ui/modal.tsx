"use client";

import { useEffect, useRef } from "react";

type ModalPlacement = "center" | "right";

type ModalProps = {
    isOpen: boolean;
    // "right" is the full-height drawer, with a lighter backdrop so the page stays readable.
    placement?: ModalPlacement;
    onClose: () => void;
    labelledBy: string;
    // Panel size and position, e.g. "mt-15 w-140".
    panelClassName: string;
    children: React.ReactNode;
};

const PLACEMENT_CLASS_NAMES: Record<ModalPlacement, { dialog: string; layout: string; panel: string }> = {
    center: {
        dialog: "backdrop:bg-overlay",
        layout: "flex min-h-full items-start justify-center px-4",
        panel: "rounded-3xl",
    },
    right: {
        dialog: "backdrop:bg-overlay-light",
        layout: "flex h-full justify-end",
        panel: "h-full overflow-hidden rounded-l-2xl",
    },
};

/**
 * Native <dialog> opened with showModal(), so the browser handles the top layer, the inert page
 * behind it and focus containment. Esc and a click on the backdrop close it.
 */
export default function Modal({
    isOpen,
    placement = "center",
    onClose,
    labelledBy,
    panelClassName,
    children,
}: ModalProps) {
    const placementClassNames = PLACEMENT_CLASS_NAMES[placement];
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

    function handleCancel(event: React.SyntheticEvent<HTMLDialogElement>) {
        event.preventDefault();
        onClose();
    }

    function handleClick(event: React.MouseEvent<HTMLDialogElement>) {
        if (event.target === dialogRef.current || event.target === layoutRef.current) {
            onClose();
        }
    }

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby={labelledBy}
            onCancel={handleCancel}
            onClick={handleClick}
            className={`fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-y-auto bg-transparent p-0 ${placementClassNames.dialog}`}>
            <div
                ref={layoutRef}
                className={placementClassNames.layout}>
                {isOpen ? (
                    <div className={`bg-white shadow-modal ${placementClassNames.panel} ${panelClassName}`}>
                        {children}
                    </div>
                ) : null}
            </div>
        </dialog>
    );
}
