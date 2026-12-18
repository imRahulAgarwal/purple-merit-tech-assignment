# Creators App

> **View it at a 1440 × 960 viewport.**
>
> - The designs are 1440 × 960 frames, so the build matches them pixel for pixel only at that size.
> - In Chrome: DevTools → Toggle device toolbar → Responsive → set 1440 × 960.
> - At other sizes (for example 1920 × 1080) the layout will not look the same as the design.

## Creators App overview

- A creator sign-up flow and a creator dashboard with bookings, built from the Figma designs.
- There is no backend. Every request is answered by mock data, so the app runs with `npm install` and `npm run dev`.
- The signed-in creator is **Aanya**, the same person the design uses (`aanya@example.com`, `creators.app/aanya`).

### Tech stack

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
| Photo crop      | react-easy-crop                                           |

## Auth flow

- The sign-in / sign-up modal opens from "Sign In" or "Join as a Creator" on the landing page.
- The mock is in `src/lib/mock-auth.ts`, its values in `src/data/auth.ts`. It answers after 600 ms.
- Use these values to reach every screen:

| To see                                   | Enter                                                       |
| ---------------------------------------- | ----------------------------------------------------------- |
| Existing account → "Enter your password" | Email `aanya@example.com`                                   |
| Successful log-in                        | Password `ExamplePassword@123`                              |
| Wrong password                           | Any other password                                          |
| New account → "Create a password"        | Any other valid email                                       |
| Invalid email                            | Text that is not an email, e.g. `aanya`                     |
| Mobile sign-in → OTP                     | Any valid Indian mobile number (10 digits, starts with 6–9) |
| Correct OTP                              | `123456` (any other code shows an error)                    |
| OTP for an existing account → website    | Mobile `98765 43210`                                        |
| OTP for a new number → profile           | Any other number                                            |
| Username taken                           | `aanya`, `admin` or `creator`                               |
| File too large                           | A PNG/JPG over 5 MB                                         |
| Upload failed                            | A photo whose file name contains `fail`, or go offline      |

- Google and Apple buttons only show a toast.
- Esc or a click outside closes the modal on every step except the profile step.
- Every finished sign-in or sign-up opens `/your-website` ("Here's your website").
- "Skip to Dashboard" goes to Home (`/home`). Bookings is one click away in the sidebar.
- "Complete Building the Website" has no next screen in the design, so it does nothing yet.

## Booking flow

- Routes: `/home`, `/bookings`, `/bookings/availability`.
- The dashboard is designed at 1440px. On narrower screens the wide blocks shrink to fit, so nothing scrolls sideways (checked down to 1024px).
- On screens shorter than 824px the sidebar scrolls on its own.
- Data lives in `src/data/bookings.ts`. Saves answer after 800 ms. A full reload starts again from the mock data.

### About the Home page

- The design shows the call notification over a page with "Good afternoon, Aanya" and grey skeleton cards.
- The sidebar on that page highlights **Bookings**, but it is not the Bookings page: Bookings has its own designs.
- So it is built as **Home** at `/home`, with Home highlighted in the sidebar.
- The skeleton cards are all the design gives. Home has no real content designed.
- Other sidebar items with no design (Messages, Analytics, Brands & Work, DM Automation, Scheduling Posts, Wallet & Earnings, Learn & Earn) are plain `#` links.

### Mock time

- "Now" is **Mon, Oct 5 2026, 1:45 PM** (IST) and moves forward with real time.
- Add `?now=` to the first page you open to pick another time:

| To see                                                | Open                                                |
| ----------------------------------------------------- | --------------------------------------------------- |
| Empty Bookings page (not set up yet)                  | `/bookings?setup=0`                                 |
| Dashboard, Kabir's call in 2h 15m, Join not open yet  | `/bookings`                                         |
| Join open (10 min before), "Starts in 8 min" reminder | `/bookings?now=2026-10-05T15:52` (or `/home?now=…`) |
| Call live: "Join now", "Kabir is waiting" reminder    | `/bookings?now=2026-10-05T16:02`                    |
| Kabir's call over, Ananya moves up to Next call       | `/bookings?now=2026-10-05T16:31`                    |
| Unsaved-changes dialog                                | Change any hour on Availability, then click a link  |
| Booked-calls warning in "Add unavailable days"        | Pick Oct 20 – Oct 22 (Ananya Rao and Mamaearth)     |

### Actions

- Accept moves the request into Upcoming.
- Decline shows a toast with Undo for 5 seconds.
- Not designed, so they only show a toast: Join / Open lobby, Details and "⋯" on Upcoming rows.
- "Cancel all upcoming calls" sits under Upcoming (from the design's dashboard variant). Its confirm step is not designed, so it only shows a toast.
- The Pricing tab shows a "coming soon" note.

## My understanding of the design

### Where the design contradicts itself

- I believe these were placed on purpose, to see whether a candidate copies pixel by pixel or notices the contradiction.
- Where the design contradicts itself, the build follows the consistent version.
- **Email sign-in card jumps.**
    - The card sits 48px lower once the email field is active than when it is empty. The mobile-number card does not move.
    - Built: the card stays in one place in both states.
- **Password eye icon.**
    - When the password is shown (the weak-password error state), the design still uses the open-eye icon.
    - Built: the icon switches to a crossed-out eye while the password is visible, so the button shows its state.
- **Home vs Bookings.**
    - The page with the call notification and skeleton cards highlights Bookings in the sidebar, but it is not the Bookings page.
    - Built: as Home, with Home highlighted (see "About the Home page").
- **Crop modal stands alone.**
    - The crop modal has no profile card behind it, while the upload-failed modal shows the card behind it.
    - Built: both as drawn.
- **Warning icon colours.**
    - Warning icons are dark grey (`#353241`) in every error row, except "Profile photo is required", where the icon is red.
    - Each icon is 16px, centred on the text with a 6px gap.
- **"1 other request for this time" line.**
    - On Priya's request card, this line sits above "View details" in some dashboard screens (the details-drawer screen and others), but not in the "starts in 8 min" dashboard.
    - Built: the line is shown whenever a request clashes with another one.
- **"Availability" vs "Availability & pricing".**
    - Some availability screens are titled "Availability" with no tabs. Others are titled "Availability & pricing" with Availability / Pricing tabs.
    - Built: "Availability & pricing" with tabs, because the Pricing-tab dialog only makes sense with tabs. Pricing has no design, so it shows a "coming soon" note.
- **Two "Save changes to availability?" dialogs.**
    - The same unsaved-changes dialog is drawn twice with different buttons.
    - Leaving the page (sidebar link or "← Bookings"): "Discard" · "Save and leave" · "Keep editing".
    - Switching to the Pricing tab: "Discard" · "Save availability" · "Stay on Availability".
    - Built: both as drawn, each for its own case. Closing or reloading the browser tab shows the browser's own prompt, which cannot be styled.

### Not covered by the design

- **No file-type check on the profile photo.**
    - The file picker offers only PNG and JPG, but a file picked through "All files" (for example a GIF, WebP or PDF) is not checked.
    - The design has no error for a wrong file type, so none is shown.
    - Only the 5 MB size limit and the upload-failed case have designed errors, and both are built.
- **No way to remove a time slot.**
    - The slot editor in the design has only save (✓) and cancel (×).
    - Added: a trash button in the slot editor, so a slot can be removed. Without it, a slot could only be changed, never deleted.
