"use client";

import { useState } from "react";

import AuthModal from "@/components/auth/auth-modal";
import LandingHeader from "@/components/landing/landing-header";
import LandingHero from "@/components/landing/landing-hero";

export default function LandingPage() {
    const [isAuthOpen, setIsAuthOpen] = useState(false);

    return (
        <div className="min-h-full flex-1 bg-landing-page">
            <LandingHeader
                onOpenAuth={() => {
                    setIsAuthOpen(true);
                }}
            />
            <LandingHero />
            <AuthModal
                isOpen={isAuthOpen}
                onClose={() => {
                    setIsAuthOpen(false);
                }}
            />
        </div>
    );
}
