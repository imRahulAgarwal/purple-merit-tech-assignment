"use client";

import { useEffect, useState } from "react";

import AuthCard from "@/components/auth/auth-card";
import BackButton from "@/components/auth/back-button";
import ErrorMessage from "@/components/auth/error-message";
import OtpInput from "@/components/auth/otp-input";
import PrimaryButton from "@/components/auth/primary-button";
import StepHeading from "@/components/auth/step-heading";
import { AUTH_MESSAGES, OTP_LENGTH, OTP_RESEND_SECONDS } from "@/data/auth";
import { sendOtp, verifyOtp } from "@/lib/mock-auth";
import { formatPhoneWithCountryCode } from "@/lib/phone";

type OtpStepProps = {
    phoneDigits: string;
    onBack: () => void;
    onVerified: (result: { hasAccount: boolean }) => void;
};

const ERROR_ID = "otp-error";
const EMPTY_DIGITS: string[] = Array.from({ length: OTP_LENGTH }, () => {
    return "";
});

function formatCountdown({ seconds }: { seconds: number }) {
    return `00:${String(seconds).padStart(2, "0")}`;
}

export default function OtpStep({ phoneDigits, onBack, onVerified }: OtpStepProps) {
    const [digits, setDigits] = useState<string[]>(EMPTY_DIGITS);
    const [hasError, setHasError] = useState(false);
    const [isVerifying, setIsVerifying] = useState(false);
    const [secondsLeft, setSecondsLeft] = useState(OTP_RESEND_SECONDS);
    const isCodeComplete = digits.every((digit) => {
        return digit !== "";
    });

    useEffect(() => {
        if (secondsLeft === 0) {
            return;
        }

        const timer = setTimeout(() => {
            setSecondsLeft(secondsLeft - 1);
        }, 1000);

        return () => {
            clearTimeout(timer);
        };
    }, [secondsLeft]);

    function changeDigits(nextDigits: string[]) {
        setHasError(false);
        setDigits(nextDigits);
    }

    async function resendCode() {
        setSecondsLeft(OTP_RESEND_SECONDS);
        await sendOtp({ phoneDigits });
    }

    async function submitCode(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setIsVerifying(true);

        const { isCodeCorrect, hasAccount } = await verifyOtp({ phoneDigits, code: digits.join("") });
        setIsVerifying(false);

        if (isCodeCorrect === false) {
            setHasError(true);
            return;
        }

        onVerified({ hasAccount });
    }

    return (
        <AuthCard
            size="auth"
            className="p-12">
            <BackButton onClick={onBack} />
            <div className="flex flex-col gap-6">
                <StepHeading
                    id="auth-dialog-title"
                    title="Enter verification code"
                    description={
                        <>
                            We sent a 6-digit code to{" "}
                            <span className="whitespace-nowrap">{formatPhoneWithCountryCode({ phoneDigits })}.</span>
                        </>
                    }
                />
                <form
                    noValidate
                    onSubmit={submitCode}
                    className="flex flex-col gap-6">
                    <OtpInput
                        digits={digits}
                        hasError={hasError}
                        describedBy={hasError ? ERROR_ID : undefined}
                        onChange={changeDigits}
                    />
                    {hasError && (
                        <ErrorMessage
                            id={ERROR_ID}
                            message={AUTH_MESSAGES.otpMismatch}
                        />
                    )}
                    <p className="text-center text-sm leading-5 text-muted">
                        Didn&apos;t get a code?{" "}
                        {secondsLeft > 0 ? (
                            <span className="font-medium text-ink">
                                Resend in {formatCountdown({ seconds: secondsLeft })}
                            </span>
                        ) : (
                            <button
                                type="button"
                                onClick={resendCode}
                                className="cursor-pointer font-medium text-ink">
                                Resend code
                            </button>
                        )}
                    </p>
                    <PrimaryButton
                        disabled={isCodeComplete === false}
                        isLoading={isVerifying}>
                        Verify
                    </PrimaryButton>
                </form>
            </div>
        </AuthCard>
    );
}
