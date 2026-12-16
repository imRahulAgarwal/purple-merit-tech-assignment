// Static values for the auth flow.

export const TOAST_DURATION_MS = 3000;

// Mock backend values. Listed in the README so every screen can be reached.
export const MOCK_DELAY_MS = 600;
export const MOCK_EXISTING_EMAIL = "rahulagarwal@example.com";

export const AUTH_MESSAGES = {
    invalidEmail: "Please enter a valid email address.",
    googleUnavailable: "Google sign-in isn't available yet.",
    appleUnavailable: "Apple sign-in isn't available yet.",
} as const;
