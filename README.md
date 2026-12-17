# Creators App

## Tech stack

| Area            | Tool                                                      |
| --------------- | --------------------------------------------------------- |
| Framework       | Next.js 16 (App Router, Turbopack)                        |
| UI library      | React 19                                                  |
| Language        | TypeScript                                                |
| Styling         | Tailwind CSS 4 (with the `@tailwindcss/turbopack` loader) |
| Forms           | React Hook Form + `@hookform/resolvers`                   |
| Validation      | Zod                                                       |
| Linting         | ESLint (`eslint-config-next`, `@stylistic/eslint-plugin`) |
| Formatting      | Prettier + `prettier-plugin-tailwindcss`                  |
| Git hooks       | Husky + lint-staged                                       |
| Commit messages | commitlint (Conventional Commits)                         |
| Hosting         | Vercel                                                    |
| Icons           | lucide-react                                              |
| Photo Crop      | react-easy-crop                                           |

## Auth flow

The sign-in / sign-up modal opens from "Sign In" or "Join as a Creator" on the landing page.

There is no backend. A mock (`src/lib/mock-auth.ts`, values in `src/data/auth.ts`) answers after 600 ms. Use these values to reach every screen:

| To see                                   | Enter                                                       |
| ---------------------------------------- | ----------------------------------------------------------- |
| Existing account → "Enter your password" | Email `rahulagarwal@example.com`                            |
| Successful log-in                        | Password `ExamplePassword@123`                              |
| Wrong password                           | Any other password                                          |
| New account → "Create a password"        | Any other valid email                                       |
| Invalid email                            | Text that is not an email, e.g. `rahulagarwal`              |
| Mobile sign-in → OTP                     | Any valid Indian mobile number (10 digits, starts with 6–9) |
| Correct OTP                              | `123456` (any other code shows an error)                    |
| OTP for an existing account → signed in  | Mobile `98765 43210`                                        |
| OTP for a new number → profile           | Any other number                                            |
| Username taken                           | `rahul`, `rahulagarwal`, `admin` or `creator`               |
| File too large                           | A PNG/JPG over 5 MB                                         |
| Upload failed                            | A photo whose file name contains `fail`, or go offline      |

Google and Apple buttons only show a toast. Esc or a click outside closes the modal on every step except the profile step.
