import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                gold: {
                    300: "#E2C97E",
                    400: "#D4B860",
                    500: "#C9A84C",
                    600: "#B8973F",
                    700: "#9A7D2E",
                },
                obsidian: {
                    DEFAULT: "#0A0A0A",
                    50: "#1A1A1A",
                    100: "#141414",
                    200: "#0F0F0F",
                },
                charcoal: {
                    DEFAULT: "#1A1A1A",
                    50: "#2A2A2A",
                    100: "#222222",
                    200: "#1C1C1C",
                },
                cream: {
                    DEFAULT: "#F5F0E8",
                    50: "#FAF7F2",
                    100: "#F5F0E8",
                    200: "#EDE5D5",
                },
            },
            fontFamily: {
                serif: ["Playfair Display", "Georgia", "serif"],
                sans: ["Inter", "system-ui", "sans-serif"],
            },
            animation: {
                "fade-in": "fadeIn 0.8s ease-in-out forwards",
                "slide-up": "slideUp 0.6s ease-out forwards",
                "slide-down": "slideDown 0.6s ease-out forwards",
                "scale-in": "scaleIn 0.5s ease-out forwards",
                shimmer: "shimmer 2s infinite",
            },
            keyframes: {
                fadeIn: {
                    from: { opacity: "0" },
                    to: { opacity: "1" },
                },
                slideUp: {
                    from: { opacity: "0", transform: "translateY(30px)" },
                    to: { opacity: "1", transform: "translateY(0)" },
                },
                slideDown: {
                    from: { opacity: "0", transform: "translateY(-30px)" },
                    to: { opacity: "1", transform: "translateY(0)" },
                },
                scaleIn: {
                    from: { opacity: "0", transform: "scale(0.95)" },
                    to: { opacity: "1", transform: "scale(1)" },
                },
                shimmer: {
                    "0%": { backgroundPosition: "-200% 0" },
                    "100%": { backgroundPosition: "200% 0" },
                },
            },
            backgroundImage: {
                "gold-gradient":
                    "linear-gradient(135deg, #C9A84C 0%, #E2C97E 50%, #C9A84C 100%)",
                "dark-gradient":
                    "linear-gradient(180deg, #0A0A0A 0%, #1A1A1A 50%, #0A0A0A 100%)",
                "hero-overlay":
                    "linear-gradient(to bottom, rgba(10,10,10,0.3) 0%, rgba(10,10,10,0.7) 100%)",
            },
            spacing: {
                "18": "4.5rem",
                "88": "22rem",
                "128": "32rem",
            },
        },
    },
    plugins: [],
};

export default config;
