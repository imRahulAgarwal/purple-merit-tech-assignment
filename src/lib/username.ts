import { MAX_USERNAME_LENGTH } from "@/data/auth";

export function normalizeUsername({ value }: { value: string }) {
    return value
        .toLowerCase()
        .replace(/[^a-z0-9._]/g, "")
        .slice(0, MAX_USERNAME_LENGTH);
}

function toUsernamePart({ name }: { name: string }) {
    return name.toLowerCase().replace(/[^a-z0-9]/g, "");
}

/**
 * Builds the three suggestions shown when a username is taken,
 * following the design's pattern: rahul.agarwal, rahul_a, itsrahul.
 */
export function getUsernameSuggestions({ firstName, lastName }: { firstName: string; lastName: string }) {
    const first = toUsernamePart({ name: firstName });
    const last = toUsernamePart({ name: lastName });

    if (first === "") {
        return [];
    }

    const suggestions = [`its${first}`];

    if (last !== "") {
        suggestions.unshift(`${first}.${last}`, `${first}_${last.charAt(0)}`);
    }

    return suggestions;
}
