import { z } from "zod";

import { AUTH_MESSAGES, MAX_USERNAME_LENGTH, MIN_PASSWORD_LENGTH, MIN_USERNAME_LENGTH } from "@/data/auth";

// Indian mobile numbers: 10 digits, starting with 6, 7, 8 or 9.
const INDIAN_PHONE_PATTERN = /^[6-9]\d{9}$/;
const USERNAME_PATTERN = new RegExp(`^[a-z0-9._]{${MIN_USERNAME_LENGTH},${MAX_USERNAME_LENGTH}}$`);

export const emailFormSchema = z.object({
    email: z.email({ error: AUTH_MESSAGES.invalidEmail }),
});

export const phoneFormSchema = z.object({
    phoneDigits: z.string().regex(INDIAN_PHONE_PATTERN, { error: AUTH_MESSAGES.invalidPhone }),
});

export const loginPasswordFormSchema = z.object({
    password: z.string().min(1),
});

export const newPasswordFormSchema = z.object({
    password: z
        .string()
        .min(MIN_PASSWORD_LENGTH, { error: AUTH_MESSAGES.weakPassword })
        .regex(/[A-Za-z]/, { error: AUTH_MESSAGES.weakPassword })
        .regex(/\d/, { error: AUTH_MESSAGES.weakPassword })
        .regex(/[^A-Za-z0-9]/, { error: AUTH_MESSAGES.weakPassword }),
});

export const profileFormSchema = z.object({
    firstName: z.string().trim().min(1),
    lastName: z.string().trim().min(1),
    username: z.string().regex(USERNAME_PATTERN, { error: AUTH_MESSAGES.usernameFormat }),
});

export type EmailFormValues = z.infer<typeof emailFormSchema>;
export type PhoneFormValues = z.infer<typeof phoneFormSchema>;
export type LoginPasswordFormValues = z.infer<typeof loginPasswordFormSchema>;
export type NewPasswordFormValues = z.infer<typeof newPasswordFormSchema>;
export type ProfileFormValues = z.infer<typeof profileFormSchema>;

export function isStrongPassword({ password }: { password: string }) {
    return newPasswordFormSchema.safeParse({ password }).success;
}
