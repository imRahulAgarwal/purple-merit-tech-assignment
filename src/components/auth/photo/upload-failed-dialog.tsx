import { TriangleAlert } from "lucide-react";

import PhotoDialog from "@/components/auth/photo/photo-dialog";
import PrimaryButton from "@/components/auth/primary-button";

type UploadFailedDialogProps = {
    isOpen: boolean;
    isRetrying: boolean;
    onCancel: () => void;
    onRetry: () => void;
};

export default function UploadFailedDialog({ isOpen, isRetrying, onCancel, onRetry }: UploadFailedDialogProps) {
    return (
        <PhotoDialog
            isOpen={isOpen}
            titleId="upload-failed-dialog-title"
            title="Upload failed"
            description="Check your connection and try again."
            onClose={onCancel}>
            <div className="flex aspect-square w-full flex-col items-center justify-center gap-4 rounded-xl bg-auth-surface-warm">
                <div className="flex size-14 items-center justify-center rounded-full bg-white">
                    <TriangleAlert
                        aria-hidden="true"
                        className="size-6 text-ink"
                        strokeWidth={1.75}
                    />
                </div>
                <p className="text-sm leading-auto font-medium text-ink">Upload failed</p>
            </div>
            <div className="grid grid-cols-auth-photo-actions gap-3">
                <button
                    type="button"
                    onClick={onCancel}
                    className="h-12 cursor-pointer text-sm leading-auto font-medium text-muted">
                    Cancel
                </button>
                <PrimaryButton
                    type="button"
                    weight="medium"
                    isLoading={isRetrying}
                    onClick={onRetry}>
                    Try Again
                </PrimaryButton>
            </div>
        </PhotoDialog>
    );
}
