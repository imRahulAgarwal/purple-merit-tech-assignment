import { Plus, TriangleAlert, User } from "lucide-react";

import { AUTH_MESSAGES } from "@/data/auth";

export type PhotoError = "required" | "tooLarge";

type AvatarPickerProps = {
    photoUrl: string | null;
    photoError: PhotoError | null;
    onPickPhoto: () => void;
};

const ERROR_ID = "profile-photo-error";

// Avatar area of the profile card: empty, with a photo, or with a photo error.
export default function AvatarPicker({ photoUrl, photoError, onPickPhoto }: AvatarPickerProps) {
    const errorId = photoError === null ? undefined : ERROR_ID;

    return (
        <div className="mt-6 flex flex-col items-center">
            {photoUrl === null ? (
                <EmptyAvatarButton
                    hasError={photoError !== null}
                    describedBy={errorId}
                    onClick={onPickPhoto}
                />
            ) : (
                <>
                    {/* eslint-disable-next-line @next/next/no-img-element -- local object URL of the cropped photo */}
                    <img
                        src={photoUrl}
                        alt="Your profile photo"
                        className="size-20 rounded-full object-cover"
                    />
                    <button
                        type="button"
                        aria-describedby={errorId}
                        onClick={onPickPhoto}
                        className="mt-2 cursor-pointer text-sm leading-5 text-muted underline underline-offset-2">
                        Replace Photo
                    </button>
                </>
            )}
            {photoError !== null && (
                <p
                    id={ERROR_ID}
                    role="alert"
                    className="mt-5 flex items-center justify-center gap-1.5 text-center text-xs leading-5 text-auth-error-photo-text">
                    {/* The design's icon is red for "required" and dark for "too large". */}
                    <TriangleAlert
                        aria-hidden="true"
                        className={`size-3.5 shrink-0 ${photoError === "required" ? "text-auth-error-photo-ring" : "text-ink"}`}
                    />
                    {photoError === "required" ? AUTH_MESSAGES.photoRequired : AUTH_MESSAGES.photoTooLarge}
                </p>
            )}
        </div>
    );
}

type EmptyAvatarButtonProps = {
    hasError: boolean;
    describedBy?: string;
    onClick: () => void;
};

function EmptyAvatarButton({ hasError, describedBy, onClick }: EmptyAvatarButtonProps) {
    const ringClassName = hasError ? "border-2 border-auth-error-photo-ring" : "";

    return (
        <button
            type="button"
            aria-label="Add a profile photo"
            aria-describedby={describedBy}
            onClick={onClick}
            className={`relative flex size-20 cursor-pointer items-center justify-center rounded-full bg-auth-avatar ${ringClassName}`}>
            <User
                aria-hidden="true"
                className="size-10 text-auth-avatar-icon"
                strokeWidth={1.75}
            />
            <span className="absolute right-0 bottom-0 flex size-5 items-center justify-center rounded-full bg-ink">
                <Plus
                    aria-hidden="true"
                    className="size-3 text-white"
                    strokeWidth={3}
                />
            </span>
        </button>
    );
}
