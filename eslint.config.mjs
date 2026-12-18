import stylistic from "@stylistic/eslint-plugin";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import tailwindcss from "eslint-plugin-tailwindcss";

const ARBITRARY_CLASS = "/(^|[\\s:])-?[a-z][a-z0-9-]*-\\[[^\\]\\s]+\\]/";
const OUTSIDE_CLASS_NAME = ":not(JSXAttribute[name.name='className'] *)";
const ARBITRARY_MESSAGE = "Do not use arbitrary Tailwind values. Use the scale or add a token in globals.css.";

// Statements that end with a block. The stylistic rule below wants a blank line after these, so the local rule skips them.
const BLOCK_LIKE_TYPES = new Set([
    "BlockStatement",
    "ClassDeclaration",
    "ForInStatement",
    "ForOfStatement",
    "ForStatement",
    "FunctionDeclaration",
    "IfStatement",
    "SwitchStatement",
    "TryStatement",
    "WhileStatement",
]);

const FUNCTION_TYPES = new Set(["ArrowFunctionExpression", "FunctionDeclaration", "FunctionExpression"]);

// @stylistic/padding-line-between-statements cannot tell an if/case body from a function body,
// so this small local rule handles the "no blank line before a nested return" case.
const localPlugin = {
    rules: {
        "no-blank-line-before-nested-return": {
            meta: {
                type: "layout",
                fixable: "whitespace",
                messages: { blankLine: "No blank line before a return inside an if, else, case or loop body." },
            },
            create(context) {
                const sourceCode = context.sourceCode;

                return {
                    ReturnStatement(node) {
                        const parent = node.parent;
                        const isInFunctionBody =
                            parent.type === "BlockStatement" && FUNCTION_TYPES.has(parent.parent.type);

                        if (isInFunctionBody || (parent.type !== "BlockStatement" && parent.type !== "SwitchCase")) {
                            return;
                        }

                        const siblings = parent.type === "SwitchCase" ? parent.consequent : parent.body;
                        const previousStatement = siblings[siblings.indexOf(node) - 1];

                        if (previousStatement === undefined || BLOCK_LIKE_TYPES.has(previousStatement.type)) {
                            return;
                        }

                        const tokenBefore = sourceCode.getTokenBefore(node, { includeComments: true });

                        if (node.loc.start.line - tokenBefore.loc.end.line < 2) {
                            return;
                        }

                        context.report({
                            node,
                            messageId: "blankLine",
                            fix(fixer) {
                                const between = sourceCode.text.slice(tokenBefore.range[1], node.range[0]);
                                const lineBreak = between.includes("\r\n") ? "\r\n" : "\n";
                                const indent = between.split(/\r?\n/).pop();

                                return fixer.replaceTextRange(
                                    [tokenBefore.range[1], node.range[0]],
                                    lineBreak + indent
                                );
                            },
                        });
                    },
                };
            },
        },
    },
};

const eslintConfig = defineConfig([
    ...nextVitals,
    ...nextTs,
    {
        plugins: {
            "@stylistic": stylistic,
            local: localPlugin,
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
            // No blank line before a return inside an if/else/case/loop body. Function bodies keep theirs.
            "local/no-blank-line-before-nested-return": "error",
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
