"use client";

import { useState } from "react";

import AuthCard from "@/components/auth/auth-card";
import BackButton from "@/components/auth/back-button";
import EmailPill from "@/components/auth/email-pill";
import PrimaryButton from "@/components/auth/primary-button";
import StepHeading from "@/components/auth/step-heading";
import { sendPasswordResetLink } from "@/lib/mock-auth";

type ResetPasswordStepProps = {
    email: string;
    onBack: () => void;
    onEditEmail: () => void;
    onLinkSent: () => void;
};

export default function ResetPasswordStep({ email, onBack, onEditEmail, onLinkSent }: ResetPasswordStepProps) {
    const [isSending, setIsSending] = useState(false);

    async function sendLink() {
        setIsSending(true);
        await sendPasswordResetLink({ email });
        setIsSending(false);
        onLinkSent();
    }

    return (
        <AuthCard
            size="auth"
            className="p-6 sm:p-12">
            <BackButton onClick={onBack} />
            <EmailPill
                email={email}
                onEdit={onEditEmail}
            />
            <StepHeading
                id="auth-dialog-title"
                title="Reset your password"
                description="We'll send a reset link to the email above."
            />
            <PrimaryButton
                type="button"
                isLoading={isSending}
                onClick={sendLink}
                className="mt-6">
                Send Reset Link
            </PrimaryButton>
        </AuthCard>
    );
}
