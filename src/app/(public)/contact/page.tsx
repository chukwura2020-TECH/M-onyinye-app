import type { Metadata } from "next";
import { MapPin, Clock, Mail, MessageCircle } from "lucide-react";
import MapSection from "@/components/sections/MapSection";

export const metadata: Metadata = {
    title: "Contact Us",
    description:
        "Get in touch with Mama Onyinye LandMark. Visit us on University Road, Nsukka, or reach us via WhatsApp, email, or our online reservation form.",
};

export default function ContactPage() {
    const mapsUrl =
        process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL ||
        "https://maps.google.com/maps?q=University+Rd,+Nsukka,+Enugu,+Nigeria&output=embed";

    return (
        <div className="min-h-screen bg-obsidian pt-24">
            {/* Header */}
            <div className="section-padding pb-0 text-center">
                <p className="text-gold-500 text-xs tracking-[0.3em] uppercase mb-4">Get In Touch</p>
                <h1 className="section-title mb-4">
                    We&apos;d Love to<span className="gold-gradient-text italic"> Hear From You</span>
                </h1>
                <p className="section-subtitle max-w-xl mx-auto">
                    Whether you have a reservation enquiry, event request, or just want to say hello — we're always here.
                </p>
            </div>

            {/* Contact info cards */}
            <div className="section-padding">
                <div className="container-wide">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1 mb-16">
                        {[
                            {
                                icon: MapPin,
                                title: "Address",
                                value: "V94W+P6Q, University Rd, Government Station, Nsukka 410111, Enugu",
                                link: null,
                            },
                            {
                                icon: Clock,
                                title: "Opening Hours",
                                value: "Monday – Sunday\n9:00 AM – 9:00 PM",
                                link: null,
                            },
                            {
                                icon: MessageCircle,
                                title: "WhatsApp",
                                value: "Chat with us instantly for reservations and enquiries",
                                link: `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}`,
                                linkLabel: "Open WhatsApp →",
                            },
                            {
                                icon: Mail,
                                title: "Email",
                                value: "info@mamaonyinye.com",
                                link: "mailto:info@mamaonyinye.com",
                                linkLabel: "Send Email →",
                            },
                        ].map(({ icon: Icon, title, value, link, linkLabel }) => (
                            <div key={title} className="bg-charcoal border border-white/5 p-8 hover:border-gold-700/20 transition-colors">
                                <div className="w-10 h-10 border border-gold-700/30 flex items-center justify-center mb-6">
                                    <Icon size={18} className="text-gold-600" />
                                </div>
                                <h3 className="font-serif text-gold-400 font-semibold mb-3">{title}</h3>
                                <p className="text-white/50 text-sm leading-relaxed whitespace-pre-line mb-3">{value}</p>
                                {link && (
                                    <a
                                        href={link}
                                        target={link.startsWith("http") ? "_blank" : undefined}
                                        rel={link.startsWith("http") ? "noopener noreferrer" : undefined}
                                        className="text-gold-500 text-xs hover:text-gold-400 transition-colors"
                                    >
                                        {linkLabel}
                                    </a>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <MapSection src={mapsUrl} title="Find Mama Onyinye LandMark" />
        </div>
    );
}
