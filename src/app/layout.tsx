import type { Metadata } from "next";
import { Geist, Inter } from "next/font/google";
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

export const metadata: Metadata = {
    title: "Creators App",
    description: "Sign in or sign up to creators.app.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="en"
            className={`${inter.variable} ${geist.variable} h-full antialiased`}>
            <body className="flex min-h-full flex-col font-sans">
                <ToastProvider>{children}</ToastProvider>
            </body>
        </html>
    );
}
