import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    metadataBase: new URL(
        process.env.NEXT_PUBLIC_SITE_URL ?? "https://mamaonyinye.com"
    ),
    title: {
        default: "Mama Onyinye LandMark – Fine Dining & Events | Nsukka, Nigeria",
        template: "%s | Mama Onyinye LandMark",
    },
    description:
        "Experience exceptional dining, private events, catering, and outdoor dining at Mama Onyinye LandMark — Nsukka's premier luxury restaurant destination.",
    keywords: [
        "Mama Onyinye",
        "restaurant Nsukka",
        "fine dining Nigeria",
        "event catering Enugu",
        "private dining Nsukka",
        "outdoor catering Nigeria",
    ],
    openGraph: {
        type: "website",
        locale: "en_NG",
        url: "/",
        siteName: "Mama Onyinye LandMark",
        title: "Mama Onyinye LandMark – Fine Dining & Events",
        description:
            "Nsukka's premier luxury restaurant. Restaurant • Events • Catering • Private Dining • Outdoor Catering.",
        images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Mama Onyinye LandMark" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "Mama Onyinye LandMark",
        description: "Fine Dining & Events in Nsukka, Nigeria",
    },
    robots: { index: true, follow: true },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Inter:wght@300;400;500;600;700&display=swap"
                    rel="stylesheet"
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "Restaurant",
                            name: "Mama Onyinye LandMark",
                            address: {
                                "@type": "PostalAddress",
                                streetAddress: "V94W+P6Q, University Rd, Government Station",
                                addressLocality: "Nsukka",
                                postalCode: "410111",
                                addressRegion: "Enugu",
                                addressCountry: "NG",
                            },
                            geo: {
                                "@type": "GeoCoordinates",
                                latitude: 6.8647,
                                longitude: 7.3944,
                            },
                            openingHours: "Mo-Su 09:00-21:00",
                            servesCuisine: ["Nigerian", "African", "Continental"],
                            priceRange: "$$",
                            telephone: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER,
                            url: "https://mamaonyinye.com",
                            hasMenu: "https://mamaonyinye.com/menu",
                            acceptsReservations: "True",
                        }),
                    }}
                />
            </head>
            <body>{children}</body>
        </html>
    );
}
