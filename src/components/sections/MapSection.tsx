"use client";
import { motion } from "framer-motion";

interface Props {
    src: string;
    title?: string;
}

export default function MapSection({ src, title = "Find Us" }: Props) {
    return (
        <section className="section-padding bg-charcoal" id="map">
            <div className="container-wide">
                <div className="text-center mb-10">
                    <p className="text-gold-500 text-xs tracking-[0.3em] uppercase mb-3">Location</p>
                    <h2 className="section-title">{title}</h2>
                    <p className="section-subtitle mt-3 max-w-md mx-auto">
                        V94W+P6Q, University Rd, Government Station, Nsukka 410111, Enugu, Nigeria
                    </p>
                </div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="relative border border-gold-700/20 overflow-hidden"
                    style={{ height: "400px" }}
                >
                    <iframe
                        src={src || "https://maps.google.com/maps?q=University+Rd,+Nsukka,+Enugu,+Nigeria&output=embed"}
                        width="100%"
                        height="100%"
                        style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) saturate(120%) brightness(85%)" }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Mama Onyinye LandMark Location"
                        id="google-map"
                    />
                </motion.div>
            </div>
        </section>
    );
}
