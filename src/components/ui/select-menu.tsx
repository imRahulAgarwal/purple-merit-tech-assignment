"use client";

import { Check, ChevronDown } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";

import { useDismiss } from "@/hooks/use-dismiss";

// Matches the list's p-1.5.
const OPTION_LIST_PADDING = 6;

export type SelectOption<Value> = {
    value: Value;
    label: string;
    // Greyed out and not clickable. Shown at the right of the row, e.g. "In use".
    disabledLabel?: string;
};

type SelectMenuProps<Value> = {
    label: string;
    value: Value;
    options: SelectOption<Value>[];
    onChange: (value: Value) => void;
    leadingIcon?: React.ReactNode;
    triggerClassName: string;
    menuClassName?: string;
    footer?: React.ReactNode;
    isInitiallyOpen?: boolean;
};

/**
 * Button plus a listbox drawn like the design's time dropdown (§7.4 of the spec). Keyboard:
 * arrows move, Enter or Space picks, Esc closes. A click outside closes it without a change.
 */
export default function SelectMenu<Value extends string | number>({
    label,
    value,
    options,
    onChange,
    leadingIcon,
    triggerClassName,
    menuClassName = "w-47",
    footer,
    isInitiallyOpen = false,
}: SelectMenuProps<Value>) {
    const [isOpen, setIsOpen] = useState(isInitiallyOpen);
    const [activeIndex, setActiveIndex] = useState(() => {
        return options.findIndex((option) => {
            return option.value === value;
        });
    });
    const wrapperRef = useRef<HTMLDivElement>(null);
    const listRef = useRef<HTMLUListElement>(null);
    const listId = useId();
    const selectedOption = options.find((option) => {
        return option.value === value;
    });

    const closeMenu = useCallback(() => {
        setIsOpen(false);
    }, []);

    useDismiss({ ref: wrapperRef, isOpen, onDismiss: closeMenu });

    // The list opens with the current value third from the top, as in the design (two earlier
    // times stay visible above it).
    useEffect(() => {
        const list = listRef.current;
        const selectedIndex = options.findIndex((option) => {
            return option.value === value;
        });

        if (isOpen === false || list === null || selectedIndex < 0) {
            return;
        }

        const selectedOption = list.children[selectedIndex] as HTMLElement;

        list.scrollTop = selectedOption.offsetTop - 2 * selectedOption.offsetHeight - OPTION_LIST_PADDING;
        // Only when the menu opens: arrow keys scroll on their own below.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen]);

    // Keep the option picked with the arrow keys in view.
    useEffect(() => {
        if (isOpen === false) {
            return;
        }

        const activeOption = listRef.current?.children[activeIndex] as HTMLElement | undefined;

        activeOption?.scrollIntoView({ block: "nearest" });
    }, [isOpen, activeIndex]);

    function openMenu() {
        setActiveIndex(
            options.findIndex((option) => {
                return option.value === value;
            })
        );
        setIsOpen(true);
    }

    function pickOption({ option }: { option: SelectOption<Value> }) {
        if (option.disabledLabel !== undefined) {
            return;
        }

        onChange(option.value);
        setIsOpen(false);
    }

    function findEnabledIndex({ from, step }: { from: number; step: number }) {
        let index = from + step;

        while (index >= 0 && index < options.length) {
            if (options[index].disabledLabel === undefined) {
                return index;
            }

            index += step;
        }

        return from;
    }

    function handleKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
        if (event.key === "Escape" && isOpen) {
            event.preventDefault();
            event.stopPropagation();
            setIsOpen(false);

            return;
        }

        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();

            if (isOpen === false) {
                openMenu();

                return;
            }

            setActiveIndex(findEnabledIndex({ from: activeIndex, step: event.key === "ArrowDown" ? 1 : -1 }));

            return;
        }

        if ((event.key === "Enter" || event.key === " ") && isOpen) {
            event.preventDefault();
            pickOption({ option: options[activeIndex] });
        }
    }

    return (
        <div
            ref={wrapperRef}
            className="relative">
            <button
                type="button"
                aria-label={label}
                aria-haspopup="listbox"
                aria-expanded={isOpen}
                aria-controls={isOpen ? listId : undefined}
                onClick={() => {
                    if (isOpen) {
                        setIsOpen(false);

                        return;
                    }

                    openMenu();
                }}
                onKeyDown={handleKeyDown}
                className={`flex cursor-pointer items-center whitespace-nowrap ${triggerClassName}`}>
                {leadingIcon}
                <span>{selectedOption?.label}</span>
                <ChevronDown
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="size-3.5 shrink-0"
                />
            </button>
            {isOpen ? (
                <div
                    className={`absolute top-full left-0 z-30 mt-1.5 rounded-control border border-border-input bg-white shadow-pop ${menuClassName}`}>
                    <ul
                        ref={listRef}
                        id={listId}
                        role="listbox"
                        aria-label={label}
                        className="max-h-52.5 overflow-y-auto p-1.5">
                        {options.map((option, index) => {
                            const isSelected = option.value === value;
                            const isDisabled = option.disabledLabel !== undefined;
                            const stateClassName = isDisabled
                                ? "cursor-not-allowed text-disabled-option"
                                : "cursor-pointer text-ink-strong";
                            const highlightClassName =
                                isSelected || index === activeIndex ? "rounded-md bg-surface-warm" : "";

                            return (
                                <li
                                    key={option.value}
                                    role="option"
                                    aria-selected={isSelected}
                                    aria-disabled={isDisabled}
                                    onPointerEnter={() => {
                                        if (isDisabled === false) {
                                            setActiveIndex(index);
                                        }
                                    }}
                                    onClick={() => {
                                        pickOption({ option });
                                    }}
                                    className={`flex h-8.25 items-center justify-between px-2.5 text-sm ${isSelected ? "font-semibold" : ""} ${stateClassName} ${highlightClassName}`}>
                                    {option.label}
                                    {isSelected ? (
                                        <Check
                                            aria-hidden="true"
                                            strokeWidth={2}
                                            className="size-3.5"
                                        />
                                    ) : null}
                                    {isDisabled ? (
                                        <span className="text-tiny font-normal">{option.disabledLabel}</span>
                                    ) : null}
                                </li>
                            );
                        })}
                    </ul>
                    {footer}
                </div>
            ) : null}
        </div>
    );
}
