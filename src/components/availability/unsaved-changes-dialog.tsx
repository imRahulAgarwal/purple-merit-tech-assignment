import Button from "@/components/ui/button";
import Modal from "@/components/ui/modal";

export type UnsavedChangesReason = "leave" | "pricing";

type UnsavedChangesDialogProps = {
    reason: UnsavedChangesReason | null;
    isSaving: boolean;
    onDiscard: () => void;
    onSave: () => void;
    onStay: () => void;
};

// Copy for the two designed cases: leaving the page (B09) and switching to Pricing (B10).
const DIALOG_COPY: Record<UnsavedChangesReason, { body: string; saveLabel: string; stayLabel: string }> = {
    leave: {
        body: "You changed your weekly hours. If you leave now, these changes won’t be saved.",
        saveLabel: "Save and leave",
        stayLabel: "Keep editing",
    },
    pricing: {
        body: "You changed your weekly hours. Save them before you switch to Pricing, or they’ll be lost.",
        saveLabel: "Save availability",
        stayLabel: "Stay on Availability",
    },
};

export default function UnsavedChangesDialog({
    reason,
    isSaving,
    onDiscard,
    onSave,
    onStay,
}: UnsavedChangesDialogProps) {
    const copy = DIALOG_COPY[reason ?? "leave"];

    return (
        <Modal
            isOpen={reason !== null}
            onClose={onStay}
            labelledBy="unsaved-changes-title"
            panelClassName="w-110 self-center px-6 pt-6.25 pb-5.5">
            <h2
                id="unsaved-changes-title"
                className="font-heading text-lg leading-6 font-semibold text-ink-strong">
                Save changes to availability?
            </h2>
            <p className="mt-3 text-sm leading-5.25 text-muted">{copy.body}</p>
            <div className="mt-3.75 grid grid-cols-2 gap-2.5">
                <Button
                    variant="secondary"
                    size="custom"
                    onClick={onDiscard}
                    className="h-10.5 rounded-control px-4 text-sm">
                    Discard
                </Button>
                <Button
                    variant={isSaving ? "loading" : "primary"}
                    size="custom"
                    onClick={onSave}
                    className="h-10 self-start rounded-control px-4 text-sm">
                    {isSaving ? "Saving…" : copy.saveLabel}
                </Button>
            </div>
            <button
                type="button"
                onClick={onStay}
                className="mx-auto mt-3.25 block cursor-pointer text-caption font-semibold text-ink">
                {copy.stayLabel}
            </button>
        </Modal>
    );
}
