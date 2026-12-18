"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";

import AuthCard from "@/components/auth/auth-card";
import ErrorMessage from "@/components/auth/error-message";
import AvatarPicker from "@/components/auth/photo/avatar-picker";
import CropPhotoDialog from "@/components/auth/photo/crop-photo-dialog";
import UploadFailedDialog from "@/components/auth/photo/upload-failed-dialog";
import useProfilePhoto from "@/components/auth/photo/use-profile-photo";
import PrimaryButton from "@/components/auth/primary-button";
import TextInput from "@/components/auth/text-input";
import { ACCEPTED_PHOTO_TYPES, AUTH_MESSAGES, PROFILE_URL_PREFIX } from "@/data/auth";
import { profileFormSchema, type ProfileFormValues } from "@/lib/auth-validation";
import { checkUsernameIsAvailable, saveProfile } from "@/lib/mock-auth";
import { getUsernameSuggestions, normalizeUsername } from "@/lib/username";

const USERNAME_ERROR_ID = "profile-username-error";
const LABEL_CLASS_NAME = "block text-caption leading-auto font-medium text-muted";

/**
 * Continue checks the username first, then the photo, so each error appears on its own as designed.
 */
export default function ProfileStep({ onCompleted }: { onCompleted: () => void }) {
    const {
        photoUrl,
        photoError,
        setPhotoError,
        cropSource,
        isUploadFailed,
        isUploading,
        fileInputRef,
        openFilePicker,
        selectFile,
        closeCrop,
        saveCrop,
        retryUpload,
        cancelUpload,
    } = useProfilePhoto();
    const [usernameSuggestions, setUsernameSuggestions] = useState<string[]>([]);
    const {
        register,
        handleSubmit,
        control,
        setError,
        clearErrors,
        setValue,
        formState: { errors, isSubmitting },
    } = useForm<ProfileFormValues>({
        resolver: zodResolver(profileFormSchema),
        defaultValues: { firstName: "", lastName: "", username: "" },
        reValidateMode: "onSubmit",
    });
    const [firstName, lastName, username] = useWatch({ control, name: ["firstName", "lastName", "username"] });
    const usernameError = errors.username?.message;
    const isFormEmpty = firstName.trim() === "" || lastName.trim() === "" || username === "";

    function getButtonAppearance() {
        if (photoError !== null) {
            return "greyed";
        }

        if (photoUrl !== null) {
            return "accent";
        }

        return "dark";
    }

    function chooseSuggestion({ suggestion }: { suggestion: string }) {
        setValue("username", suggestion);
        clearErrors("username");
        setUsernameSuggestions([]);
    }

    async function submitProfile(values: ProfileFormValues) {
        const isAvailable = await checkUsernameIsAvailable({ username: values.username });

        if (isAvailable === false) {
            setError("username", { type: "server", message: AUTH_MESSAGES.usernameTaken });
            setUsernameSuggestions(getUsernameSuggestions({ firstName: values.firstName, lastName: values.lastName }));

            return;
        }

        if (photoUrl === null) {
            setPhotoError("required");

            return;
        }

        await saveProfile({ username: values.username });
        onCompleted();
    }

    return (
        <>
            {/* The design shows the crop modal alone; the card comes back on Cancel, on Save and behind the upload-failed modal. */}
            <AuthCard
                size="profile"
                className={`flex flex-col gap-6 px-6 py-12 sm:px-10 ${cropSource === null ? "" : "invisible"}`}>
                <h2
                    id="auth-dialog-title"
                    className="text-center text-page-title leading-auto font-bold text-ink">
                    Complete your profile
                </h2>
                <p className="text-center text-sm leading-auto text-muted">This is how fans will see you.</p>
                <input
                    ref={fileInputRef}
                    type="file"
                    accept={ACCEPTED_PHOTO_TYPES}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="hidden"
                    onChange={selectFile}
                />
                <AvatarPicker
                    photoUrl={photoUrl}
                    photoError={photoError}
                    onPickPhoto={openFilePicker}
                />
                <form
                    noValidate
                    onSubmit={handleSubmit(submitProfile)}
                    className="flex flex-col gap-6">
                    <div className="grid grid-cols-2 gap-3">
                        <div className="flex flex-col gap-1.5">
                            <label
                                htmlFor="profile-first-name"
                                className={LABEL_CLASS_NAME}>
                                First Name
                            </label>
                            <TextInput
                                id="profile-first-name"
                                variant="profile"
                                autoComplete="given-name"
                                placeholder="First name"
                                data-autofocus
                                {...register("firstName")}
                            />
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <label
                                htmlFor="profile-last-name"
                                className={LABEL_CLASS_NAME}>
                                Last Name
                            </label>
                            <TextInput
                                id="profile-last-name"
                                variant="profile"
                                autoComplete="family-name"
                                placeholder="Last name"
                                {...register("lastName")}
                            />
                        </div>
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <label
                            htmlFor="profile-username"
                            className={LABEL_CLASS_NAME}>
                            Username
                        </label>
                        <Controller
                            control={control}
                            name="username"
                            render={({ field }) => {
                                return (
                                    <TextInput
                                        id="profile-username"
                                        ref={field.ref}
                                        name={field.name}
                                        variant="profile"
                                        autoComplete="username"
                                        autoCapitalize="none"
                                        spellCheck={false}
                                        placeholder="Choose a username"
                                        hasError={usernameError !== undefined}
                                        aria-describedby={usernameError === undefined ? undefined : USERNAME_ERROR_ID}
                                        value={field.value}
                                        onBlur={field.onBlur}
                                        onChange={(event) => {
                                            clearErrors("username");
                                            setUsernameSuggestions([]);
                                            field.onChange(normalizeUsername({ value: event.target.value }));
                                        }}
                                    />
                                );
                            }}
                        />
                        {usernameError !== undefined && (
                            <ErrorMessage
                                id={USERNAME_ERROR_ID}
                                message={usernameError}
                            />
                        )}
                        {usernameSuggestions.length > 0 && (
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="text-xs leading-5 text-auth-chip-label">Try:</span>
                                {usernameSuggestions.map((suggestion) => {
                                    return (
                                        <button
                                            key={suggestion}
                                            type="button"
                                            onClick={() => {
                                                chooseSuggestion({ suggestion });
                                            }}
                                            className="cursor-pointer rounded-full bg-auth-chip px-2.5 py-px text-xs leading-5 text-ink-digit">
                                            {suggestion}
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                    <p className="text-center text-xs leading-auto text-subtle">
                        {PROFILE_URL_PREFIX}
                        {username === "" ? "username" : username}
                    </p>
                    <PrimaryButton
                        appearance={getButtonAppearance()}
                        weight="normal"
                        disabled={isFormEmpty}
                        isLoading={isSubmitting}>
                        Continue
                    </PrimaryButton>
                </form>
            </AuthCard>
            <CropPhotoDialog
                key={cropSource?.imageSrc ?? "no-photo"}
                isOpen={cropSource !== null}
                imageSrc={cropSource?.imageSrc ?? null}
                isSaving={isUploading}
                onCancel={closeCrop}
                onSave={saveCrop}
            />
            <UploadFailedDialog
                isOpen={isUploadFailed}
                isRetrying={isUploading}
                onCancel={cancelUpload}
                onRetry={retryUpload}
            />
        </>
    );
}
