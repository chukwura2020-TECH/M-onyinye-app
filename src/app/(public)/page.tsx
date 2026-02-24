import type { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ServicesSection from "@/components/sections/ServicesSection";
import GalleryPreviewSection from "@/components/sections/GalleryPreviewSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import CTABanner from "@/components/sections/CTABanner";
import MapSection from "@/components/sections/MapSection";

export const metadata: Metadata = {
    title: "Mama Onyinye LandMark – Fine Dining & Events | Nsukka, Nigeria",
    description:
        "Experience exceptional dining, private events, and outside catering at Mama Onyinye LandMark — Nsukka's premier luxury restaurant on University Road.",
};

export default function HomePage() {
    const mapsUrl =
        process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL ||
        "https://maps.google.com/maps?q=University+Rd,+Nsukka,+Enugu,+Nigeria&output=embed";

    return (
        <>
            <HeroSection />
            <ServicesSection />
            <AboutSection />
            <GalleryPreviewSection />
            <TestimonialsSection />
            <CTABanner
                title="Ready to Experience the Landmark?"
                subtitle="Reserve your table today and let us craft an unforgettable experience tailored to you."
                primaryLabel="Make a Reservation"
                primaryHref="/reservations"
                secondaryLabel="Explore Our Menu"
                secondaryHref="/menu"
            />
            <MapSection src={mapsUrl} />
        </>
    );
}
