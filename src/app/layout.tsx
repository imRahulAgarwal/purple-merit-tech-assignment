import type { Metadata } from "next";
import { Geist, Instrument_Sans, Inter } from "next/font/google";
import ToastProvider from "@/providers/toast-provider";

import "./globals.css";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter-sans",
});

const geist = Geist({
    subsets: ["latin"],
    variable: "--font-geist-sans",
});

// The dashboard design renders Inter at optical size 20, which is narrower than the default.
// A second copy with the "opsz" axis keeps the auth pages on the default Inter.
const interOptical = Inter({
    subsets: ["latin"],
    axes: ["opsz"],
    variable: "--font-inter-optical",
});

// Headings on the dashboard pages (page, card and modal titles).
const instrumentSans = Instrument_Sans({
    subsets: ["latin"],
    variable: "--font-instrument-sans",
});

export const metadata: Metadata = {
    title: "Creators App",
    description: "Sign in or sign up to creators.app.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="en"
            className={`${inter.variable} ${geist.variable} ${interOptical.variable} ${instrumentSans.variable} h-full antialiased`}>
            <body className="flex min-h-full flex-col font-sans">
                <ToastProvider>{children}</ToastProvider>
            </body>
        </html>
    );
}
