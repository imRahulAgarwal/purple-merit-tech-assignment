import LandingHeader from "@/components/landing/landing-header";
import LandingHero from "@/components/landing/landing-hero";

export default function LandingPage() {
    return (
        <div className="min-h-full flex-1 bg-landing-page">
            <LandingHeader />
            <LandingHero />
        </div>
    );
}
