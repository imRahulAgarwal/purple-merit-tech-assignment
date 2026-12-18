"use client";

import { useRef } from "react";

import { OTP_LENGTH } from "@/data/auth";

/**
 * Typing into a box that already holds a digit gives a two-character value (old + new).
 * Keep only the new digit. A longer value is a paste or autofill and is kept whole.
 */
function getTypedValue({ value, currentDigit }: { value: string; currentDigit: string }) {
    if (currentDigit === "" || value.length !== 2) {
        return value;
    }

    if (value.startsWith(currentDigit)) {
        return value.slice(1);
    }

    return value.slice(0, 1);
}

type OtpInputProps = {
    digits: string[];
    hasError: boolean;
    describedBy?: string;
    onChange: (digits: string[]) => void;
};

/**
 * Six one-digit boxes. Typing moves to the next box, Backspace on an empty box
 * moves back, and pasting or autofilling a whole code fills every box from the current one.
 */
export default function OtpInput({ digits, hasError, describedBy, onChange }: OtpInputProps) {
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    function focusBox({ index }: { index: number }) {
        const boundedIndex = Math.min(Math.max(index, 0), OTP_LENGTH - 1);
        inputRefs.current[boundedIndex]?.focus();
    }

    function fillFromIndex({ index, value }: { index: number; value: string }) {
        const typedDigits = value.replace(/\D/g, "").split("");

        if (typedDigits.length === 0) {
            return;
        }

        const nextDigits = [...digits];

        typedDigits.slice(0, OTP_LENGTH - index).forEach((digit, offset) => {
            nextDigits[index + offset] = digit;
        });

        onChange(nextDigits);
        focusBox({ index: index + typedDigits.length });
    }

    function handleKeyDown({ event, index }: { event: React.KeyboardEvent<HTMLInputElement>; index: number }) {
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            focusBox({ index: index - 1 });
            return;
        }

        if (event.key === "ArrowRight") {
            event.preventDefault();
            focusBox({ index: index + 1 });
            return;
        }

        if (event.key !== "Backspace") {
            return;
        }

        event.preventDefault();
        const nextDigits = [...digits];

        if (digits[index] !== "") {
            nextDigits[index] = "";
            onChange(nextDigits);
            return;
        }

        if (index > 0) {
            nextDigits[index - 1] = "";
            onChange(nextDigits);
            focusBox({ index: index - 1 });
        }
    }

    const stateClassName = hasError ? "border-auth-error text-auth-error" : "border-border text-ink-digit";

    return (
        <div
            role="group"
            aria-label="Verification code"
            aria-describedby={describedBy}
            className="grid grid-cols-6 gap-2 sm:gap-6">
            {digits.map((digit, index) => {
                return (
                    <input
                        key={index}
                        ref={(element) => {
                            inputRefs.current[index] = element;
                        }}
                        type="text"
                        inputMode="numeric"
                        autoComplete={index === 0 ? "one-time-code" : "off"}
                        aria-label={`Digit ${index + 1}`}
                        aria-invalid={hasError}
                        data-autofocus={index === 0 ? true : undefined}
                        value={digit}
                        onChange={(event) => {
                            fillFromIndex({
                                index,
                                value: getTypedValue({ value: event.target.value, currentDigit: digit }),
                            });
                        }}
                        onKeyDown={(event) => {
                            handleKeyDown({ event, index });
                        }}
                        onFocus={(event) => {
                            event.target.select();
                        }}
                        className={`h-14 w-full rounded-lg border bg-white text-center text-2xl leading-auto outline-none sm:w-14 ${stateClassName}`}
                    />
                );
            })}
        </div>
    );
}
