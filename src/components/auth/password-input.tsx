"use client";

import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

import TextInput from "@/components/auth/text-input";

type PasswordInputProps = Omit<React.ComponentProps<"input">, "type"> & {
    hasError?: boolean;
};

export default function PasswordInput({ hasError = false, ...inputProps }: PasswordInputProps) {
    const [isVisible, setIsVisible] = useState(false);
    // The design shows the open eye in both states; the crossed-out eye tells the user the password is visible.
    const ToggleIcon = isVisible ? EyeOff : Eye;

    function toggleVisibility() {
        setIsVisible((wasVisible) => {
            return wasVisible === false;
        });
    }

    return (
        <div className="relative">
            <TextInput
                type={isVisible ? "text" : "password"}
                hasError={hasError}
                className="pr-12"
                {...inputProps}
            />
            <button
                type="button"
                aria-label={isVisible ? "Hide password" : "Show password"}
                aria-pressed={isVisible}
                onClick={toggleVisibility}
                className="absolute top-1/2 right-4 flex size-5 -translate-y-1/2 cursor-pointer items-center justify-center text-ink">
                <ToggleIcon
                    aria-hidden="true"
                    className="size-5"
                    strokeWidth={1.75}
                />
            </button>
        </div>
    );
}
