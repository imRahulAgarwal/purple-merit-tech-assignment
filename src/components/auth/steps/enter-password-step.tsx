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
import { loginPasswordFormSchema, type LoginPasswordFormValues } from "@/lib/auth-validation";
import { logInWithPassword } from "@/lib/mock-auth";

type EnterPasswordStepProps = {
    email: string;
    onBack: () => void;
    onEditEmail: () => void;
    onForgotPassword: () => void;
    onSignedIn: () => void;
};

const ERROR_ID = "enter-password-error";

export default function EnterPasswordStep({
    email,
    onBack,
    onEditEmail,
    onForgotPassword,
    onSignedIn,
}: EnterPasswordStepProps) {
    const {
        register,
        handleSubmit,
        control,
        setError,
        clearErrors,
        formState: { errors, isSubmitting },
    } = useForm<LoginPasswordFormValues>({
        resolver: zodResolver(loginPasswordFormSchema),
        defaultValues: { password: "" },
        reValidateMode: "onSubmit",
    });
    const password = useWatch({ control, name: "password" });
    const hasError = errors.password !== undefined;

    async function submitPassword(values: LoginPasswordFormValues) {
        const isCorrect = await logInWithPassword({ email, password: values.password });

        if (isCorrect === false) {
            setError("password", { type: "server", message: AUTH_MESSAGES.incorrectPassword });

            return;
        }

        onSignedIn();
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
                title="Enter your password"
                description="Welcome back! Enter your password to continue."
            />
            <form
                noValidate
                onSubmit={handleSubmit(submitPassword)}
                className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                    <label
                        htmlFor="enter-password"
                        className="sr-only">
                        Password
                    </label>
                    <PasswordInput
                        id="enter-password"
                        autoComplete="current-password"
                        placeholder="Enter your password"
                        data-autofocus
                        hasError={hasError}
                        aria-describedby={hasError ? ERROR_ID : undefined}
                        {...register("password", {
                            onChange: () => {
                                clearErrors("password");
                            },
                        })}
                    />
                    {hasError && (
                        <ErrorMessage
                            id={ERROR_ID}
                            message={AUTH_MESSAGES.incorrectPassword}
                        />
                    )}
                    <div className="flex justify-end">
                        <button
                            type="button"
                            onClick={onForgotPassword}
                            className="cursor-pointer text-base leading-6 font-semibold text-ink-strong">
                            Forgot password?
                        </button>
                    </div>
                </div>
                <PrimaryButton
                    disabled={password === ""}
                    isLoading={isSubmitting}>
                    Log In
                </PrimaryButton>
            </form>
        </AuthCard>
    );
}
