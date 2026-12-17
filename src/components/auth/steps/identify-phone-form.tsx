"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm, useWatch } from "react-hook-form";

import ErrorMessage from "@/components/auth/error-message";
import PrimaryButton from "@/components/auth/primary-button";
import TextInput from "@/components/auth/text-input";
import { PHONE_COUNTRY_CODE, PHONE_DIGIT_COUNT } from "@/data/auth";
import { phoneFormSchema, type PhoneFormValues } from "@/lib/auth-validation";
import { sendOtp } from "@/lib/mock-auth";
import { formatPhoneWithCountryCode, getPhoneDigits } from "@/lib/phone";

type PhoneFormProps = {
    isHidden: boolean;
    defaultPhoneDigits: string;
    modeSwitch: React.ReactNode;
    onOtpSent: (result: { phoneDigits: string }) => void;
};

const ERROR_ID = "identify-phone-error";

/**
 * Reads only the national digits from what is in the box. The "+91" prefix is part of the shown
 * value, so it is removed before the digits are taken.
 */
function getDigitsFromInput({ value }: { value: string }) {
    const valueWithoutCode = value.startsWith(PHONE_COUNTRY_CODE) ? value.slice(PHONE_COUNTRY_CODE.length) : value;

    return getPhoneDigits({ value: valueWithoutCode });
}

export default function PhoneForm({ isHidden, defaultPhoneDigits, modeSwitch, onOtpSent }: PhoneFormProps) {
    const {
        handleSubmit,
        control,
        clearErrors,
        formState: { errors, isSubmitting },
    } = useForm<PhoneFormValues>({
        resolver: zodResolver(phoneFormSchema),
        defaultValues: { phoneDigits: defaultPhoneDigits },
        reValidateMode: "onSubmit",
    });
    const phoneDigits = useWatch({ control, name: "phoneDigits" });
    const errorMessage = errors.phoneDigits?.message;

    async function submitPhone(values: PhoneFormValues) {
        await sendOtp({ phoneDigits: values.phoneDigits });

        onOtpSent({ phoneDigits: values.phoneDigits });
    }

    return (
        <form
            hidden={isHidden}
            noValidate
            onSubmit={handleSubmit(submitPhone)}>
            <div className="mt-6 flex items-center justify-between gap-4">
                <label
                    htmlFor="identify-phone"
                    className="text-base leading-6 font-semibold text-ink">
                    Mobile number
                </label>
                {modeSwitch}
            </div>
            <Controller
                control={control}
                name="phoneDigits"
                render={({ field }) => {
                    return (
                        <TextInput
                            id="identify-phone"
                            ref={field.ref}
                            name={field.name}
                            type="tel"
                            inputMode="numeric"
                            autoComplete="tel-national"
                            placeholder={`${PHONE_COUNTRY_CODE} 00000 00000`}
                            data-autofocus
                            hasError={errorMessage !== undefined}
                            aria-describedby={errorMessage === undefined ? undefined : ERROR_ID}
                            className="mt-6"
                            value={field.value === "" ? "" : formatPhoneWithCountryCode({ phoneDigits: field.value })}
                            onBlur={field.onBlur}
                            onChange={(event) => {
                                clearErrors("phoneDigits");
                                field.onChange(getDigitsFromInput({ value: event.target.value }));
                            }}
                        />
                    );
                }}
            />
            {errorMessage !== undefined && (
                <ErrorMessage
                    id={ERROR_ID}
                    message={errorMessage}
                    className="mt-5"
                />
            )}
            <PrimaryButton
                disabled={phoneDigits.length < PHONE_DIGIT_COUNT}
                isLoading={isSubmitting}
                className="mt-6">
                Send Code
            </PrimaryButton>
        </form>
    );
}
