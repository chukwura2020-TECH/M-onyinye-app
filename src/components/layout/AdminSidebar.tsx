"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
    LayoutDashboard,
    CalendarDays,
    BookOpen,
    ImageIcon,
    LogOut,
    ChefHat,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
    { href: "/admin/reservations", label: "Reservations", icon: CalendarDays },
    { href: "/admin/blog", label: "Blog Posts", icon: BookOpen },
    { href: "/admin/gallery", label: "Gallery", icon: ImageIcon },
];

export default function AdminSidebar() {
    const pathname = usePathname();
    const router = useRouter();

    const handleSignOut = async () => {
        const supabase = createClient();
        await supabase.auth.signOut();
        router.push("/admin/login");
        router.refresh();
    };

    return (
        <aside className="w-64 min-h-screen bg-charcoal border-r border-white/5 flex flex-col flex-shrink-0">
            {/* Logo */}
            <div className="p-6 border-b border-white/5">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gold-600/20 border border-gold-600/30 flex items-center justify-center">
                        <ChefHat size={16} className="text-gold-500" />
                    </div>
                    <div>
                        <p className="text-sm font-semibold text-white leading-none">Mama Onyinye</p>
                        <p className="text-[10px] text-gold-700 tracking-wider">Admin Panel</p>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-1">
                {navItems.map(({ href, label, icon: Icon, exact }) => {
                    const isActive = exact ? pathname === href : pathname.startsWith(href);
                    return (
                        <Link
                            key={href}
                            href={href}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-all duration-200 rounded-none",
                                isActive
                                    ? "bg-gold-500/10 text-gold-400 border-l-2 border-gold-500"
                                    : "text-white/50 hover:text-white/80 hover:bg-white/5 border-l-2 border-transparent"
                            )}
                            id={`admin-nav-${label.toLowerCase().replace(/\s/g, "-")}`}
                        >
                            <Icon size={16} />
                            {label}
                        </Link>
                    );
                })}
            </nav>

            {/* Footer */}
            <div className="p-4 border-t border-white/5">
                <Link
                    href="/"
                    className="flex items-center gap-3 px-3 py-2 text-xs text-white/30 hover:text-white/60 transition-colors"
                >
                    ← View Site
                </Link>
                <button
                    onClick={handleSignOut}
                    className="w-full flex items-center gap-3 px-3 py-2 text-sm text-white/40 hover:text-red-400 transition-colors"
                    id="admin-sign-out"
                >
                    <LogOut size={16} />
                    Sign Out
                </button>
            </div>
        </aside>
    );
}
