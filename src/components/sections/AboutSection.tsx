"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Award, Heart, Leaf } from "lucide-react";

const values = [
    { icon: Heart, label: "Passion", desc: "Every dish crafted with love and cultural pride" },
    { icon: Award, label: "Excellence", desc: "Uncompromising quality in every experience" },
    { icon: Leaf, label: "Fresh", desc: "Locally sourced, seasonal ingredients daily" },
];

export default function AboutSection() {
    return (
        <section className="section-padding bg-obsidian overflow-hidden" id="about">
            <div className="container-wide">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                    {/* Image column */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="relative h-[500px] lg:h-[600px]">
                            <Image
                                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80"
                                alt="Mama Onyinye LandMark dining interior"
                                fill
                                className="object-cover"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/40 to-transparent" />
                        </div>

                        {/* Floating stat card */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="absolute -bottom-6 -right-4 lg:right-6 bg-charcoal border border-gold-700/30 p-6 w-48"
                        >
                            <p className="font-serif text-4xl font-bold gold-gradient-text">10+</p>
                            <p className="text-white/50 text-xs mt-1 leading-relaxed">Years of culinary excellence in Nsukka</p>
                        </motion.div>

                        {/* Gold border accent */}
                        <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-gold-600/30 pointer-events-none" />
                    </motion.div>

                    {/* Text column */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <p className="text-gold-500 text-xs tracking-[0.3em] uppercase mb-4">Our Story</p>
                        <h2 className="section-title mb-6">
                            A Landmark Built on<br />
                            <span className="gold-gradient-text italic">Love & Tradition</span>
                        </h2>
                        <div className="space-y-4 text-white/60 leading-relaxed mb-8">
                            <p>
                                Mama Onyinye LandMark was born from a passion for sharing the rich, vibrant flavours of Nigerian cuisine with the world. What started as a family vision has grown into Nsukka&apos;s most celebrated culinary destination.
                            </p>
                            <p>
                                Nestled along University Road, we have served thousands of guests — from intimate family dinners to grand corporate events — always with the same warmth, excellence, and authenticity that defines us.
                            </p>
                            <p>
                                Our chefs draw inspiration from across Nigeria and the continent, crafting menus that honour tradition while embracing innovation.
                            </p>
                        </div>

                        {/* Values */}
                        <div className="grid grid-cols-3 gap-4 mb-10">
                            {values.map(({ icon: Icon, label, desc }) => (
                                <div key={label} className="text-center">
                                    <div className="w-10 h-10 border border-gold-700/30 flex items-center justify-center mx-auto mb-3">
                                        <Icon size={16} className="text-gold-600" />
                                    </div>
                                    <p className="text-gold-400 text-xs font-semibold uppercase tracking-wider mb-1">{label}</p>
                                    <p className="text-white/40 text-xs leading-relaxed">{desc}</p>
                                </div>
                            ))}
                        </div>

                        <Link href="/contact" className="btn-outline">
                            Visit Us Today
                        </Link>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
