// Step state for the auth modal.

export type AuthStep =
    "identify" | "enterPassword" | "createPassword" | "resetPassword" | "checkInbox" | "otp" | "profile" | "signedIn";

export type IdentifyMode = "email" | "mobile";

export type AuthFlowState = {
    step: AuthStep;
    identifyMode: IdentifyMode;
    email: string;
    phoneDigits: string;
};

export type AuthFlowAction =
    | { type: "emailChecked"; email: string; hasAccount: boolean }
    | { type: "otpSent"; phoneDigits: string }
    | { type: "identifyModeChanged"; identifyMode: IdentifyMode }
    | { type: "showStep"; step: AuthStep }
    | { type: "editIdentity" }
    | { type: "goBack" }
    | { type: "reset" };

export const INITIAL_AUTH_FLOW_STATE: AuthFlowState = {
    step: "identify",
    identifyMode: "email",
    email: "",
    phoneDigits: "",
};

// Where the back arrow leads from each step.
const PREVIOUS_STEP: Partial<Record<AuthStep, AuthStep>> = {
    enterPassword: "identify",
    createPassword: "identify",
    otp: "identify",
    resetPassword: "enterPassword",
    checkInbox: "resetPassword",
};

export function authFlowReducer(state: AuthFlowState, action: AuthFlowAction): AuthFlowState {
    switch (action.type) {
        case "emailChecked":
            return {
                ...state,
                email: action.email,
                identifyMode: "email",
                step: action.hasAccount ? "enterPassword" : "createPassword",
            };
        case "otpSent":
            return {
                ...state,
                phoneDigits: action.phoneDigits,
                identifyMode: "mobile",
                step: "otp",
            };
        case "identifyModeChanged":
            return { ...state, identifyMode: action.identifyMode };
        case "showStep":
            return { ...state, step: action.step };
        case "editIdentity":
            return { ...state, step: "identify", identifyMode: "email" };
        case "goBack":
            return { ...state, step: PREVIOUS_STEP[state.step] ?? state.step };
        case "reset":
            return INITIAL_AUTH_FLOW_STATE;
    }
}
