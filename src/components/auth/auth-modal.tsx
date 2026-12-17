"use client";

import { useReducer } from "react";

import AuthDialog from "@/components/auth/auth-dialog";
import CheckInboxStep from "@/components/auth/steps/check-inbox-step";
import CreatePasswordStep from "@/components/auth/steps/create-password-step";
import EnterPasswordStep from "@/components/auth/steps/enter-password-step";
import IdentifyStep from "@/components/auth/steps/identify-step";
import OtpStep from "@/components/auth/steps/otp-step";
import ProfileStep from "@/components/auth/steps/profile-step";
import ResetPasswordStep from "@/components/auth/steps/reset-password-step";
import SignedInStep from "@/components/auth/steps/signed-in-step";
import {
    authFlowReducer,
    INITIAL_AUTH_FLOW_STATE,
    type AuthFlowState,
    type AuthStep,
    type IdentifyMode,
} from "@/lib/auth-flow";

type AuthModalProps = {
    isOpen: boolean;
    onClose: () => void;
};

/*
 * Overlay strengths from the design: the identify step washes the page with ~80% white and
 * no blur; every later step uses ~50% white with a blur.
 */
const LIGHT_BACKDROP_CLASS_NAME = "backdrop:bg-white/80";
const BLURRED_BACKDROP_CLASS_NAME = "backdrop:bg-white/50 backdrop:backdrop-blur-[6px]";

/*
 * The design does not centre the cards. Each step has a fixed card top on a 960px-tall screen,
 * and error rows grow the card downward from it. Each value is written out
 * as "50dvh - (480 - top)" so the layout keeps the design's position on a 960px-tall viewport
 * and stays roughly centred on others.
 */
const CARD_TOP_CLASS_NAMES = {
    identifyEmail: "pt-[max(16px,calc(50dvh-305px))]",
    identifyMobile: "pt-[max(16px,calc(50dvh-218px))]",
    password: "pt-[max(16px,calc(50dvh-229px))]",
    createPassword: "pt-[max(16px,calc(50dvh-213px))]",
    otp: "pt-[max(16px,calc(50dvh-193px))]",
    profile: "pt-[max(16px,calc(50dvh-258px))]",
};

function getLayoutClassName({ state }: { state: AuthFlowState }) {
    switch (state.step) {
        case "identify":
            return state.identifyMode === "email"
                ? CARD_TOP_CLASS_NAMES.identifyEmail
                : CARD_TOP_CLASS_NAMES.identifyMobile;
        case "enterPassword":
        case "resetPassword":
        case "checkInbox":
            return CARD_TOP_CLASS_NAMES.password;
        case "createPassword":
            return CARD_TOP_CLASS_NAMES.createPassword;
        case "otp":
            return CARD_TOP_CLASS_NAMES.otp;
        case "profile":
            return CARD_TOP_CLASS_NAMES.profile;
        case "signedIn":
            return "items-center py-4";
    }
}

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
    const [state, dispatch] = useReducer(authFlowReducer, INITIAL_AUTH_FLOW_STATE);
    const isProfileStep = state.step === "profile";

    function closeModal() {
        dispatch({ type: "reset" });
        onClose();
    }

    function showStep({ step }: { step: AuthStep }) {
        dispatch({ type: "showStep", step });
    }

    return (
        <AuthDialog
            isOpen={isOpen}
            canClose={isProfileStep === false}
            onClose={closeModal}
            labelledBy="auth-dialog-title"
            focusKey={`${state.step}-${state.identifyMode}`}
            backdropClassName={state.step === "identify" ? LIGHT_BACKDROP_CLASS_NAME : BLURRED_BACKDROP_CLASS_NAME}
            layoutClassName={`items-start pb-4 ${getLayoutClassName({ state })}`}>
            {isOpen && (
                <AuthStepContent
                    state={state}
                    onShowStep={showStep}
                    onEmailChecked={({ email, hasAccount }) => {
                        dispatch({ type: "emailChecked", email, hasAccount });
                    }}
                    onOtpSent={({ phoneDigits }) => {
                        dispatch({ type: "otpSent", phoneDigits });
                    }}
                    onIdentifyModeChange={(identifyMode) => {
                        dispatch({ type: "identifyModeChanged", identifyMode });
                    }}
                    onBack={() => {
                        dispatch({ type: "goBack" });
                    }}
                    onEditIdentity={() => {
                        dispatch({ type: "editIdentity" });
                    }}
                />
            )}
        </AuthDialog>
    );
}

type AuthStepContentProps = {
    state: AuthFlowState;
    onShowStep: (options: { step: AuthStep }) => void;
    onEmailChecked: (result: { email: string; hasAccount: boolean }) => void;
    onOtpSent: (result: { phoneDigits: string }) => void;
    onIdentifyModeChange: (identifyMode: IdentifyMode) => void;
    onBack: () => void;
    onEditIdentity: () => void;
};

function AuthStepContent({
    state,
    onShowStep,
    onEmailChecked,
    onOtpSent,
    onIdentifyModeChange,
    onBack,
    onEditIdentity,
}: AuthStepContentProps) {
    switch (state.step) {
        case "identify":
            return (
                <IdentifyStep
                    mode={state.identifyMode}
                    onModeChange={onIdentifyModeChange}
                    email={state.email}
                    phoneDigits={state.phoneDigits}
                    onEmailChecked={onEmailChecked}
                    onOtpSent={onOtpSent}
                />
            );
        case "enterPassword":
            return (
                <EnterPasswordStep
                    email={state.email}
                    onBack={onBack}
                    onEditEmail={onEditIdentity}
                    onForgotPassword={() => {
                        onShowStep({ step: "resetPassword" });
                    }}
                    onSignedIn={() => {
                        onShowStep({ step: "signedIn" });
                    }}
                />
            );
        case "createPassword":
            return (
                <CreatePasswordStep
                    email={state.email}
                    onBack={onBack}
                    onEditEmail={onEditIdentity}
                    onAccountCreated={() => {
                        onShowStep({ step: "profile" });
                    }}
                />
            );
        case "resetPassword":
            return (
                <ResetPasswordStep
                    email={state.email}
                    onBack={onBack}
                    onEditEmail={onEditIdentity}
                    onLinkSent={() => {
                        onShowStep({ step: "checkInbox" });
                    }}
                />
            );
        case "checkInbox":
            return (
                <CheckInboxStep
                    email={state.email}
                    onBack={onBack}
                    onEditEmail={onEditIdentity}
                    onBackToLogIn={() => {
                        onShowStep({ step: "enterPassword" });
                    }}
                />
            );
        case "otp":
            return (
                <OtpStep
                    phoneDigits={state.phoneDigits}
                    onBack={onBack}
                    onVerified={({ hasAccount }) => {
                        onShowStep({ step: hasAccount ? "signedIn" : "profile" });
                    }}
                />
            );
        case "profile":
            return (
                <ProfileStep
                    onCompleted={() => {
                        onShowStep({ step: "signedIn" });
                    }}
                />
            );
        case "signedIn":
            return <SignedInStep />;
    }
}
