"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const galleryImages = [
    { src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80", alt: "Signature Nigerian cuisine" },
    { src: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&q=80", alt: "Fresh colourful ingredients" },
    { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80", alt: "Elegant dining atmosphere" },
    { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80", alt: "Private dining event" },
    { src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80", alt: "Restaurant bar experience" },
    { src: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=600&q=80", alt: "Premium cocktail selection" },
];

export default function GalleryPreviewSection() {
    return (
        <section className="section-padding bg-obsidian" id="gallery-preview">
            <div className="container-wide">
                <div className="text-center mb-12">
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-gold-500 text-xs tracking-[0.3em] uppercase mb-4"
                    >
                        Gallery
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="section-title"
                    >
                        A Feast for the Eyes
                    </motion.h2>
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="grid grid-cols-2 lg:grid-cols-3 gap-1"
                >
                    {galleryImages.map((img, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.97 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.06 }}
                            className="group relative overflow-hidden aspect-square"
                        >
                            <Image
                                src={img.src}
                                alt={img.alt}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                                sizes="(max-width: 768px) 50vw, 33vw"
                            />
                            <div className="absolute inset-0 bg-obsidian/0 group-hover:bg-obsidian/50 transition-all duration-500 flex items-center justify-center">
                                <p className="text-white/0 group-hover:text-white/90 text-xs text-center px-4 transition-all duration-500 font-light tracking-wide">
                                    {img.alt}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                <div className="text-center mt-10">
                    <Link href="/gallery" className="btn-outline">
                        View Full Gallery
                    </Link>
                </div>
            </div>
        </section>
    );
}
