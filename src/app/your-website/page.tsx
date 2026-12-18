import type { Metadata } from "next";
import { DM_Sans, Figtree, Urbanist } from "next/font/google";

import YourWebsitePage from "@/components/your-website/your-website-page";

// The three extra preview fonts load only on this page. Geist is already loaded in the root layout.
const figtree = Figtree({
    subsets: ["latin"],
    variable: "--font-figtree-family",
});

const dmSans = DM_Sans({
    subsets: ["latin"],
    variable: "--font-dm-sans-family",
});

const urbanist = Urbanist({
    subsets: ["latin"],
    variable: "--font-urbanist-family",
});

export const metadata: Metadata = {
    title: "Your website · Creators App",
};

export default function Page() {
    return (
        <div className={`${figtree.variable} ${dmSans.variable} ${urbanist.variable} min-h-full flex-1 bg-white`}>
            <YourWebsitePage />
        </div>
    );
}
