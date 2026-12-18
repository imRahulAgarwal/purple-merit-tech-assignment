"use client";

import { useState } from "react";

import AuthCard from "@/components/auth/auth-card";
import BackButton from "@/components/auth/back-button";
import EmailPill from "@/components/auth/email-pill";
import PrimaryButton from "@/components/auth/primary-button";
import StepHeading from "@/components/auth/step-heading";
import { sendPasswordResetLink } from "@/lib/mock-auth";

type CheckInboxStepProps = {
    email: string;
    onBack: () => void;
    onEditEmail: () => void;
    onBackToLogIn: () => void;
};

// "Resend link" sends the link again; the design shows no confirmation for it.
export default function CheckInboxStep({ email, onBack, onEditEmail, onBackToLogIn }: CheckInboxStepProps) {
    const [isResending, setIsResending] = useState(false);

    async function resendLink() {
        setIsResending(true);
        await sendPasswordResetLink({ email });
        setIsResending(false);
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
                title="Check your inbox"
                description={`We've sent a password reset link to ${email}.`}
            />
            <div className="flex flex-col gap-5.5">
                <PrimaryButton
                    type="button"
                    onClick={onBackToLogIn}>
                    Back to Log In
                </PrimaryButton>
                <p className="text-caption leading-auto text-subtle">
                    Didn&apos;t get it?{" "}
                    <button
                        type="button"
                        disabled={isResending}
                        onClick={resendLink}
                        className="cursor-pointer disabled:cursor-wait">
                        Resend link
                    </button>
                </p>
            </div>
        </AuthCard>
    );
}
