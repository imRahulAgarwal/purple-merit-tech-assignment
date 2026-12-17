import stylistic from "@stylistic/eslint-plugin";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import tailwindcss from "eslint-plugin-tailwindcss";

const ARBITRARY_CLASS = "/(^|[\\s:])-?[a-z][a-z0-9-]*-\\[[^\\]\\s]+\\]/";
const OUTSIDE_CLASS_NAME = ":not(JSXAttribute[name.name='className'] *)";
const ARBITRARY_MESSAGE = "Do not use arbitrary Tailwind values. Use the scale or add a token in globals.css.";

const eslintConfig = defineConfig([
    ...nextVitals,
    ...nextTs,
    {
        plugins: {
            "@stylistic": stylistic,
        },
        rules: {
            // Every if/else/for/while body must use curly braces, even for one line.
            curly: ["error", "all"],
            // A blank line after the closing brace of a block before the next statement.
            // "else" and "else if" are part of the same statement, so they stay attached to the brace.
            "@stylistic/padding-line-between-statements": [
                "error",
                {
                    blankLine: "always",
                    prev: "block-like",
                    next: "*",
                },
            ],
        },
    },
    {
        files: ["src/**/*.{ts,tsx}"],
        plugins: { tailwindcss },
        settings: { tailwindcss: { cssConfigPath: "./src/app/globals.css" } },
        rules: {
            "tailwindcss/no-arbitrary-value": "error",
            "no-restricted-syntax": [
                "error",
                { selector: `Literal[value=${ARBITRARY_CLASS}]${OUTSIDE_CLASS_NAME}`, message: ARBITRARY_MESSAGE },
                {
                    selector: `TemplateElement[value.raw=${ARBITRARY_CLASS}]${OUTSIDE_CLASS_NAME}`,
                    message: ARBITRARY_MESSAGE,
                },
            ],
        },
    },
    // Override default ignores of eslint-config-next.
    globalIgnores([
        // Default ignores of eslint-config-next:
        ".next/**",
        "out/**",
        "build/**",
        "next-env.d.ts",
    ]),
]);

export default eslintConfig;
