// Static values for the auth flow.

export const OTP_LENGTH = 6;
export const OTP_RESEND_SECONDS = 30;

export const PHONE_COUNTRY_CODE = "+91";
export const PHONE_DIGIT_COUNT = 10;

export const MIN_USERNAME_LENGTH = 3;
export const MAX_USERNAME_LENGTH = 30;
export const PROFILE_URL_PREFIX = "creators.app/";

export const MAX_PHOTO_SIZE_BYTES = 5 * 1024 * 1024;
export const ACCEPTED_PHOTO_TYPES = "image/png,image/jpeg";
export const CROPPED_PHOTO_SIZE = 400;

export const TOAST_DURATION_MS = 3000;
export const MIN_PASSWORD_LENGTH = 8;

// Mock backend values. Listed in the README so every screen can be reached.
export const MOCK_DELAY_MS = 600;
export const MOCK_EXISTING_EMAIL = "rahulagarwal@example.com";
export const MOCK_PASSWORD = "ExamplePassword@123";
export const MOCK_EXISTING_PHONE = "9876543210";
export const MOCK_OTP = "123456";
export const MOCK_TAKEN_USERNAMES = ["rahulagarwal", "rahul", "admin", "creator"];
export const MOCK_UPLOAD_FAIL_KEYWORD = "fail";

export const AUTH_MESSAGES = {
    invalidEmail: "Please enter a valid email address.",
    invalidPhone: "Please enter a valid mobile number.",
    incorrectPassword: "Incorrect password. Try again or reset it.",
    weakPassword: "Password must be 8+ characters and include a letter, a number, and a symbol.",
    passwordHint: "Use 8+ characters with a mix of letters, numbers & symbols.",
    otpMismatch: "That code didn't match. Try again.",
    photoRequired: "A profile photo is required",
    photoTooLarge: "This file is too large. Please use a PNG or JPG under 5MB.",
    usernameTaken: "This username is already taken.",
    usernameFormat: "Use 3 - 30 letters, numbers, dots or underscores.",
    googleUnavailable: "Google sign-in isn't available yet.",
    appleUnavailable: "Apple sign-in isn't available yet.",
} as const;
