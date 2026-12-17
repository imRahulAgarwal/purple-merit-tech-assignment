type SuccessToastProps = {
    isVisible: boolean;
    children: React.ReactNode;
    action?: React.ReactNode;
};

/*
 * Green toast centred at the bottom of the screen, as in the design. The live region is always
 * mounted, so screen readers announce each new message.
 */
export default function SuccessToast({ isVisible, children, action }: SuccessToastProps) {
    return (
        <div
            role="status"
            aria-live="polite"
            className="pointer-events-none fixed bottom-8 left-1/2 z-50 -translate-x-1/2">
            {isVisible ? (
                <div className="pointer-events-auto flex h-10.25 items-center gap-3 rounded-xl bg-success px-5.5 text-sm whitespace-nowrap text-white shadow-pop">
                    {children}
                    {action}
                </div>
            ) : null}
        </div>
    );
}
