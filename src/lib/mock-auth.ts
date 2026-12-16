import {
    MOCK_DELAY_MS,
    MOCK_EXISTING_EMAIL,
    MOCK_EXISTING_PHONE,
    MOCK_OTP,
    MOCK_PASSWORD,
    MOCK_TAKEN_USERNAMES,
    MOCK_UPLOAD_FAIL_KEYWORD,
} from "@/data/auth";

// There is no real backend in this assignment. These functions stand in for API calls
// and wait briefly so the disabled "loading" state of buttons is visible.

async function waitForMockResponse() {
    await new Promise((resolve) => {
        setTimeout(resolve, MOCK_DELAY_MS);
    });
}

export async function checkEmailHasAccount({ email }: { email: string }) {
    await waitForMockResponse();
    return email.trim().toLowerCase() === MOCK_EXISTING_EMAIL;
}

export async function logInWithPassword({ email, password }: { email: string; password: string }) {
    await waitForMockResponse();
    return email.trim().toLowerCase() === MOCK_EXISTING_EMAIL && password === MOCK_PASSWORD;
}

export async function createAccount({ email, password }: { email: string; password: string }) {
    await waitForMockResponse();
    return email.length > 0 && password.length > 0;
}

export async function sendPasswordResetLink({ email }: { email: string }) {
    await waitForMockResponse();
    return email.length > 0;
}

export async function sendOtp({ phoneDigits }: { phoneDigits: string }) {
    await waitForMockResponse();
    return phoneDigits.length > 0;
}

/**
 * Returns whether the code matched and, if it did, whether the number already has an account,
 * because a new number continues to the profile step while an existing one is signed in.
 */
export async function verifyOtp({ phoneDigits, code }: { phoneDigits: string; code: string }) {
    await waitForMockResponse();

    return {
        isCodeCorrect: code === MOCK_OTP,
        hasAccount: phoneDigits === MOCK_EXISTING_PHONE,
    };
}

export async function checkUsernameIsAvailable({ username }: { username: string }) {
    await waitForMockResponse();
    return MOCK_TAKEN_USERNAMES.includes(username) === false;
}

/**
 * Simulates the photo upload. It fails when the browser is offline or the original file name
 * contains the fail keyword, so reviewers can reach the "Upload failed" screen.
 */
export async function uploadProfilePhoto({ fileName }: { fileName: string }) {
    await waitForMockResponse();
    if (navigator.onLine === false) {
        return false;
    }

    return fileName.toLowerCase().includes(MOCK_UPLOAD_FAIL_KEYWORD) === false;
}

export async function saveProfile({ username }: { username: string }) {
    await waitForMockResponse();
    return username.length > 0;
}
