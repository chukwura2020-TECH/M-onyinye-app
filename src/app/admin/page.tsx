import { createAdminClient } from "@/lib/supabase/server";
import { CalendarDays, CheckCircle, Clock, Users } from "lucide-react";
import { formatDate } from "@/lib/utils";

async function getStats() {
    try {
        const supabase = createAdminClient();
        const today = new Date().toISOString().split("T")[0];

        const [{ count: total }, { count: pending }, { count: confirmedToday }, { data: recent }] =
            await Promise.all([
                supabase.from("reservations").select("*", { count: "exact", head: true }),
                supabase.from("reservations").select("*", { count: "exact", head: true }).eq("status", "pending"),
                supabase.from("reservations").select("*", { count: "exact", head: true }).eq("date", today).eq("status", "confirmed"),
                supabase.from("reservations").select("*").order("created_at", { ascending: false }).limit(5),
            ]);

        return { total: total ?? 0, pending: pending ?? 0, confirmedToday: confirmedToday ?? 0, recent: recent ?? [] };
    } catch {
        return { total: 0, pending: 0, confirmedToday: 0, recent: [] };
    }
}

const statusColors: Record<string, string> = {
    pending: "bg-yellow-500/20 text-yellow-400",
    confirmed: "bg-green-500/20 text-green-400",
    cancelled: "bg-red-500/20 text-red-400",
};

export default async function AdminDashboardPage() {
    const { total, pending, confirmedToday, recent } = await getStats();

    const stats = [
        { label: "Total Reservations", value: total, icon: CalendarDays, color: "text-blue-400" },
        { label: "Pending Approval", value: pending, icon: Clock, color: "text-yellow-400" },
        { label: "Confirmed Today", value: confirmedToday, icon: CheckCircle, color: "text-green-400" },
        { label: "Services Offered", value: 5, icon: Users, color: "text-gold-400" },
    ];

    return (
        <div className="p-8">
            <div className="mb-8">
                <h1 className="font-serif text-2xl text-white">Dashboard</h1>
                <p className="text-white/40 text-sm mt-1">Welcome back to Mama Onyinye LandMark admin</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                {stats.map(({ label, value, icon: Icon, color }) => (
                    <div key={label} className="bg-charcoal border border-white/5 p-6">
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <p className="text-white/40 text-xs font-medium uppercase tracking-wider">{label}</p>
                                <p className={`font-serif text-4xl font-bold mt-1 ${color}`}>{value}</p>
                            </div>
                            <Icon size={20} className={`${color} opacity-60`} />
                        </div>
                    </div>
                ))}
            </div>

            {/* Recent Reservations */}
            <div className="bg-charcoal border border-white/5">
                <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
                    <h2 className="font-serif text-base text-white">Recent Reservations</h2>
                    <a href="/admin/reservations" className="text-gold-500 text-xs hover:text-gold-400 transition-colors">
                        View All →
                    </a>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full admin-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Service</th>
                                <th>Date</th>
                                <th>Guests</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recent.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="text-center text-white/30 py-8">
                                        No reservations yet. Connect Supabase to see live data.
                                    </td>
                                </tr>
                            ) : (
                                recent.map((r: Record<string, string | number | boolean | null>) => (
                                    <tr key={String(r.id)}>
                                        <td className="font-medium text-white/80">{String(r.name)}</td>
                                        <td className="capitalize">{String(r.service).replace("_", " ")}</td>
                                        <td>{formatDate(String(r.date))}</td>
                                        <td>{String(r.guests)}</td>
                                        <td>
                                            <span className={`px-2 py-0.5 text-xs font-medium rounded-sm ${statusColors[String(r.status)] ?? ""}`}>
                                                {String(r.status)}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
