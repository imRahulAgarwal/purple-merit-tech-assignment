"use client";

import { Mail, Smartphone } from "lucide-react";

import AuthCard from "@/components/auth/auth-card";
import { AppleIcon, GoogleIcon } from "@/components/auth/brand-icons";
import EmailForm from "@/components/auth/steps/identify-email-form";
import PhoneForm from "@/components/auth/steps/identify-phone-form";
import { AUTH_MESSAGES } from "@/data/auth";
import type { IdentifyMode } from "@/lib/auth-flow";
import { useToast } from "@/providers/toast-provider";

type IdentifyStepProps = {
    mode: IdentifyMode;
    onModeChange: (mode: IdentifyMode) => void;
    email: string;
    phoneDigits: string;
    onEmailChecked: (result: { email: string; hasAccount: boolean }) => void;
    onOtpSent: (result: { phoneDigits: string }) => void;
};

export default function IdentifyStep({
    mode,
    onModeChange,
    email,
    phoneDigits,
    onEmailChecked,
    onOtpSent,
}: IdentifyStepProps) {
    const { showToast } = useToast();

    function switchMode() {
        onModeChange(mode === "email" ? "mobile" : "email");
    }

    return (
        <AuthCard size="auth">
            <div className="px-6 pt-12 pb-8 sm:px-12">
                <div
                    aria-hidden="true"
                    className="mx-auto size-18 rounded-full bg-[repeating-conic-gradient(var(--color-auth-logo-dark)_0_25%,var(--color-auth-logo-light)_0_50%)] bg-size-[9px_9px]"
                />
                <h2
                    id="auth-dialog-title"
                    className="mt-6 text-center text-xl leading-7 font-semibold text-ink">
                    Welcome to Creators.app
                </h2>
                <p className="mt-1 text-center text-base leading-6 text-muted">Please sign in or sign up below.</p>
                {/* Both forms stay mounted (one is hidden) so each keeps what the user typed when switching modes. */}
                <div>
                    <EmailForm
                        isHidden={mode !== "email"}
                        defaultEmail={email}
                        onEmailChecked={onEmailChecked}
                        modeSwitch={
                            <ModeSwitchButton
                                label="Use Mobile Number"
                                icon={<Smartphone className="size-3.5" />}
                                onClick={switchMode}
                            />
                        }
                    />
                    <PhoneForm
                        isHidden={mode !== "mobile"}
                        defaultPhoneDigits={phoneDigits}
                        onOtpSent={onOtpSent}
                        modeSwitch={
                            <ModeSwitchButton
                                label="Use Email"
                                icon={<Mail className="size-3.5" />}
                                onClick={switchMode}
                            />
                        }
                    />
                </div>
            </div>
            {/* In mobile mode the design keeps only the divider line at the bottom of the card. */}
            <div className="border-t border-divider">
                {mode === "email" && (
                    <div className="flex flex-col gap-3 px-6 pt-8 pb-12 sm:px-12">
                        <SocialButton
                            label="Sign in with Google"
                            icon={<GoogleIcon className="size-5" />}
                            onClick={() => {
                                showToast({ message: AUTH_MESSAGES.googleUnavailable });
                            }}
                        />
                        <SocialButton
                            label="Sign in with Apple"
                            icon={<AppleIcon className="size-5 text-black" />}
                            onClick={() => {
                                showToast({ message: AUTH_MESSAGES.appleUnavailable });
                            }}
                        />
                    </div>
                )}
            </div>
        </AuthCard>
    );
}

type ModeSwitchButtonProps = {
    label: string;
    icon: React.ReactNode;
    onClick: () => void;
};

function ModeSwitchButton({ label, icon, onClick }: ModeSwitchButtonProps) {
    return (
        <button
            type="button"
            onClick={onClick}
            className="flex cursor-pointer items-center gap-2 text-base leading-6 font-medium text-muted">
            {icon}
            {label}
        </button>
    );
}

type SocialButtonProps = {
    label: string;
    icon: React.ReactNode;
    onClick: () => void;
};

function SocialButton({ label, icon, onClick }: SocialButtonProps) {
    return (
        <button
            type="button"
            onClick={onClick}
            className="flex h-10 w-full cursor-pointer items-center justify-center gap-3 rounded-xl border border-border bg-auth-surface-social text-base font-medium text-ink">
            {icon}
            {label}
        </button>
    );
}
