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

## Bookings flow

Routes: `/home`, `/bookings`, `/bookings/availability`. The dashboard needs a screen at least 1280px wide.

There is no backend. Data lives in `src/data/bookings.ts`, and saves answer after 800 ms. A full reload starts again from the mock data.

"Now" is **Mon, Oct 5 2026, 1:45 PM** (IST) and moves forward with real time. Add `?now=` to the first page you open to pick another time:

| To see                                                | Open                                                |
| ----------------------------------------------------- | --------------------------------------------------- |
| Empty Bookings page (not set up yet)                  | `/bookings?setup=0`                                 |
| Dashboard, Kabir's call in 2h 15m, Join not open yet  | `/bookings`                                         |
| Join open (10 min before), "Starts in 8 min" reminder | `/bookings?now=2026-10-05T15:52` (or `/home?now=…`) |
| Call live: "Join now", "Kabir is waiting" reminder    | `/bookings?now=2026-10-05T16:02`                    |
| Kabir's call over, Ananya moves up to Next call       | `/bookings?now=2026-10-05T16:31`                    |
| Unsaved-changes dialog                                | Change any hour on Availability, then click a link  |
| Booked-calls warning in "Add unavailable days"        | Pick Oct 20 – Oct 22 (Ananya Rao and Mamaearth)     |

- Accept moves the request into Upcoming. Decline shows a toast with Undo for 5 seconds.
- Not designed, so they only show a toast: Join / Open lobby, Details and "⋯" on Upcoming rows.
- The Pricing tab shows a "coming soon" note.
