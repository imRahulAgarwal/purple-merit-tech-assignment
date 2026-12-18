"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";

import AuthCard from "@/components/auth/auth-card";
import BackButton from "@/components/auth/back-button";
import EmailPill from "@/components/auth/email-pill";
import ErrorMessage from "@/components/auth/error-message";
import PasswordInput from "@/components/auth/password-input";
import PrimaryButton from "@/components/auth/primary-button";
import StepHeading from "@/components/auth/step-heading";
import { AUTH_MESSAGES } from "@/data/auth";
import { isStrongPassword, newPasswordFormSchema, type NewPasswordFormValues } from "@/lib/auth-validation";
import { createAccount } from "@/lib/mock-auth";

type CreatePasswordStepProps = {
    email: string;
    onBack: () => void;
    onEditEmail: () => void;
    onAccountCreated: () => void;
};

const HINT_ID = "create-password-hint";

export default function CreatePasswordStep({ email, onBack, onEditEmail, onAccountCreated }: CreatePasswordStepProps) {
    // "onTouched": the weak-password error first appears on blur, then updates as the user types.
    const {
        register,
        handleSubmit,
        control,
        formState: { errors, isSubmitting },
    } = useForm<NewPasswordFormValues>({
        resolver: zodResolver(newPasswordFormSchema),
        defaultValues: { password: "" },
        mode: "onTouched",
    });
    const password = useWatch({ control, name: "password" });
    const hasError = errors.password !== undefined && password !== "";

    async function submitPassword(values: NewPasswordFormValues) {
        await createAccount({ email, password: values.password });

        onAccountCreated();
    }

    return (
        <AuthCard
            size="auth"
            className="flex flex-col gap-6 p-6 sm:p-12">
            <BackButton onClick={onBack} />
            <EmailPill
                email={email}
                onEdit={onEditEmail}
            />
            <StepHeading
                id="auth-dialog-title"
                title="Create a password"
                description="You're creating a new Creators.app account."
            />
            <form
                noValidate
                onSubmit={handleSubmit(submitPassword)}
                className="flex flex-col gap-6">
                <div className="flex flex-col gap-3">
                    <label
                        htmlFor="create-password"
                        className="sr-only">
                        Password
                    </label>
                    <PasswordInput
                        id="create-password"
                        autoComplete="new-password"
                        placeholder="Create a password"
                        data-autofocus
                        hasError={hasError}
                        aria-describedby={HINT_ID}
                        {...register("password")}
                    />
                    {hasError ? (
                        <ErrorMessage
                            id={HINT_ID}
                            message={AUTH_MESSAGES.weakPassword}
                        />
                    ) : (
                        <p
                            id={HINT_ID}
                            className="font-sans text-xs leading-auto text-subtle">
                            {AUTH_MESSAGES.passwordHint}
                        </p>
                    )}
                </div>
                <PrimaryButton
                    disabled={isStrongPassword({ password }) === false}
                    isLoading={isSubmitting}>
                    Create Account
                </PrimaryButton>
            </form>
        </AuthCard>
    );
}
