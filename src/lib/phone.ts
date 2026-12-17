import { PHONE_COUNTRY_CODE, PHONE_DIGIT_COUNT } from "@/data/auth";

export function getPhoneDigits({ value }: { value: string }) {
    return value.replace(/\D/g, "").slice(0, PHONE_DIGIT_COUNT);
}

// Shown as "98765 43210", the grouping used in the design.
export function formatPhoneDigits({ phoneDigits }: { phoneDigits: string }) {
    if (phoneDigits.length <= 5) {
        return phoneDigits;
    }

    return `${phoneDigits.slice(0, 5)} ${phoneDigits.slice(5)}`;
}

export function formatPhoneWithCountryCode({ phoneDigits }: { phoneDigits: string }) {
    return `${PHONE_COUNTRY_CODE} ${formatPhoneDigits({ phoneDigits })}`;
}
