"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";

import ErrorMessage from "@/components/auth/error-message";
import PrimaryButton from "@/components/auth/primary-button";
import TextInput from "@/components/auth/text-input";
import { emailFormSchema, type EmailFormValues } from "@/lib/auth-validation";
import { checkEmailHasAccount } from "@/lib/mock-auth";

type EmailFormProps = {
    isHidden: boolean;
    defaultEmail: string;
    modeSwitch: React.ReactNode;
    onEmailChecked: (result: { email: string; hasAccount: boolean }) => void;
};

const ERROR_ID = "identify-email-error";

export default function EmailForm({ isHidden, defaultEmail, modeSwitch, onEmailChecked }: EmailFormProps) {
    const {
        register,
        handleSubmit,
        control,
        clearErrors,
        formState: { errors, isSubmitting },
    } = useForm<EmailFormValues>({
        resolver: zodResolver(emailFormSchema),
        defaultValues: { email: defaultEmail },
        reValidateMode: "onSubmit",
    });
    const email = useWatch({ control, name: "email" });
    const errorMessage = errors.email?.message;

    async function submitEmail(values: EmailFormValues) {
        const hasAccount = await checkEmailHasAccount({ email: values.email });

        onEmailChecked({ email: values.email, hasAccount });
    }

    return (
        <form
            hidden={isHidden}
            noValidate
            onSubmit={handleSubmit(submitEmail)}>
            <div className="mt-6 flex items-center justify-between gap-4">
                <label
                    htmlFor="identify-email"
                    className="text-base leading-6 font-semibold text-ink">
                    Email
                </label>
                {modeSwitch}
            </div>
            <TextInput
                id="identify-email"
                type="email"
                autoComplete="email"
                placeholder="you@email.com"
                data-autofocus
                hasError={errorMessage !== undefined}
                aria-describedby={errorMessage === undefined ? undefined : ERROR_ID}
                className="mt-6"
                {...register("email", {
                    onChange: () => {
                        clearErrors("email");
                    },
                })}
            />
            {errorMessage !== undefined && (
                <ErrorMessage
                    id={ERROR_ID}
                    message={errorMessage}
                    className="mt-5"
                />
            )}
            <PrimaryButton
                disabled={email.trim() === ""}
                isLoading={isSubmitting}
                className="mt-6">
                Continue with Email
            </PrimaryButton>
        </form>
    );
}
