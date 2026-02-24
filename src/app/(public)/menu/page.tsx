import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CTABanner from "@/components/sections/CTABanner";

export const metadata: Metadata = {
    title: "Our Menu – Nigerian & Continental Cuisine",
    description:
        "Explore our curated menu of authentic Nigerian dishes and continental favourites, prepared fresh daily by our expert chefs at Mama Onyinye LandMark.",
};

const menuCategories = [
    {
        name: "Starters & Soups",
        items: [
            { name: "Ofe Onugbu (Bitter Leaf Soup)", desc: "Rich traditional soup with assorted meats and stockfish", price: "₦3,500" },
            { name: "Egusi Soup", desc: "Ground melon seed soup with leafy vegetables and dried fish", price: "₦3,200" },
            { name: "Pepper Soup (Catfish)", desc: "Aromatic spiced broth with fresh catfish and forest herbs", price: "₦4,500" },
            { name: "Oha Soup", desc: "Delicate Oha leaf soup with cocoyam thickener", price: "₦3,800" },
        ],
    },
    {
        name: "Main Dishes",
        items: [
            { name: "Jollof Rice (Party Style)", desc: "Smoky tomato rice with caramelised onions, served with protein of choice", price: "₦2,800" },
            { name: "Fried Rice & Chicken", desc: "Fragrant stir-fried rice with seasonal vegetables and grilled chicken", price: "₦3,200" },
            { name: "Pounded Yam & Ofe", desc: "Silky pounded yam served with choice of traditional soup", price: "₦4,000" },
            { name: "Fufu & Egusi", desc: "Smooth cassava fufu with rich egusi soup", price: "₦3,500" },
            { name: "Grilled Tilapia", desc: "Whole tilapia marinated in suya spice, grilled over charcoal", price: "₦5,500" },
            { name: "Ofada Rice & Ayamase", desc: "Local Ofada rice with dark pepper sauce and assorted offal", price: "₦3,600" },
        ],
    },
    {
        name: "Grills & BBQ",
        items: [
            { name: "Suya Platter", desc: "Tender skewered beef with groundnut spice blend and tomato salad", price: "₦4,200" },
            { name: "Grilled Chicken (Full)", desc: "Spatchcocked chicken marinated in our signature blend", price: "₦6,500" },
            { name: "Asun (Peppered Goat)", desc: "Smoky grilled goat meat sautéed with peppers and onions", price: "₦5,000" },
            { name: "Mixed Grill Board", desc: "Chef's selection of grilled meats served with dipping sauces", price: "₦9,500" },
        ],
    },
    {
        name: "Continental & Light Bites",
        items: [
            { name: "Pasta Arabiata", desc: "Al dente pasta in spicy tomato sauce with fresh basil", price: "₦3,200" },
            { name: "Club Sandwich", desc: "Triple-decker with grilled chicken, bacon, lettuce and tomato", price: "₦2,800" },
            { name: "Caesar Salad", desc: "Crisp romaine, parmesan shavings, croutons and classic dressing", price: "₦2,500" },
            { name: "Plantain & Egg Sauce", desc: "Pan-fried sweet plantain with spiced tomato and egg sauce", price: "₦1,800" },
        ],
    },
    {
        name: "Drinks & Desserts",
        items: [
            { name: "Zobo (Hibiscus)", desc: "Fresh hibiscus drink with ginger, cloves and natural fruit", price: "₦800" },
            { name: "Chapman", desc: "Classic Nigerian cocktail with Grenadine and soda", price: "₦1,200" },
            { name: "Puff Puff", desc: "Fluffy deep-fried dough balls dusted with icing sugar", price: "₦800" },
            { name: "Chin Chin Selection", desc: "Crunchy bite-sized snacks, sweet and spiced varieties", price: "₦600" },
        ],
    },
];

export default function MenuPage() {
    return (
        <div className="min-h-screen bg-obsidian pt-24">
            {/* Header */}
            <div className="section-padding pb-0 text-center">
                <p className="text-gold-500 text-xs tracking-[0.3em] uppercase mb-4">Our Cuisine</p>
                <h1 className="section-title mb-4">
                    The Mama Onyinye <span className="gold-gradient-text italic">Menu</span>
                </h1>
                <p className="section-subtitle max-w-xl mx-auto mb-4">
                    A celebration of Nigerian tradition and continental flair, crafted fresh daily from the finest local ingredients.
                </p>
                <p className="text-white/30 text-xs italic">Prices include VAT. Menu subject to seasonal availability.</p>
            </div>

            {/* Menu categories */}
            <div className="section-padding">
                <div className="container-narrow space-y-16">
                    {menuCategories.map((category) => (
                        <div key={category.name}>
                            <div className="flex items-center gap-4 mb-8">
                                <div className="h-px flex-1 bg-gold-700/20" />
                                <h2 className="font-serif text-xl text-gold-400 tracking-wider">{category.name}</h2>
                                <div className="h-px flex-1 bg-gold-700/20" />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/5">
                                {category.items.map((item) => (
                                    <div
                                        key={item.name}
                                        className="bg-obsidian p-6 hover:bg-charcoal transition-colors duration-200 group"
                                    >
                                        <div className="flex items-start justify-between gap-4">
                                            <div className="flex-1">
                                                <h3 className="font-serif text-base font-semibold text-white group-hover:text-gold-400 transition-colors duration-200 mb-1">
                                                    {item.name}
                                                </h3>
                                                <p className="text-white/40 text-sm leading-relaxed">{item.desc}</p>
                                            </div>
                                            <span className="text-gold-500 font-semibold text-sm flex-shrink-0">{item.price}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <CTABanner
                title="Dine With Us Tonight"
                subtitle="Every dish is better shared. Reserve your table and let us take care of the rest."
                primaryLabel="Make a Reservation"
                primaryHref="/reservations"
                secondaryLabel="Contact Us"
                secondaryHref="/contact"
            />
        </div>
    );
}
