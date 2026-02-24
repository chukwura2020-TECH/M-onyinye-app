"use client";
import { useState, useEffect, useCallback } from "react";
import { Download, Filter } from "lucide-react";
import { SERVICE_LABELS, STATUS_COLORS, formatDate, formatTime } from "@/lib/utils";
import type { Reservation } from "@/types";

const STATUS_OPTIONS = ["all", "pending", "confirmed", "cancelled"];

export default function AdminReservationsPage() {
    const [reservations, setReservations] = useState<Reservation[]>([]);
    const [loading, setLoading] = useState(true);
    const [filterStatus, setFilterStatus] = useState("all");
    const [filterDate, setFilterDate] = useState("");
    const [updating, setUpdating] = useState<string | null>(null);

    const fetchReservations = useCallback(async () => {
        setLoading(true);
        const params = new URLSearchParams();
        if (filterStatus !== "all") params.set("status", filterStatus);
        if (filterDate) params.set("date", filterDate);
        const res = await fetch(`/api/admin/reservations?${params}`);
        const data = await res.json();
        setReservations(Array.isArray(data) ? data : []);
        setLoading(false);
    }, [filterStatus, filterDate]);

    useEffect(() => {
        fetchReservations();
    }, [fetchReservations]);

    const updateStatus = async (id: string, status: string) => {
        setUpdating(id);
        await fetch("/api/admin/reservations", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id, status }),
        });
        setUpdating(null);
        fetchReservations();
    };

    const exportCSV = () => {
        const params = new URLSearchParams();
        if (filterStatus !== "all") params.set("status", filterStatus);
        if (filterDate) params.set("date", filterDate);
        window.open(`/api/admin/export?${params}`, "_blank");
    };

    return (
        <div className="p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="font-serif text-2xl text-white">Reservations</h1>
                    <p className="text-white/40 text-sm mt-1">
                        {loading ? "Loading..." : `${reservations.length} reservation${reservations.length !== 1 ? "s" : ""} found`}
                    </p>
                </div>
                <button onClick={exportCSV} className="btn-outline text-xs gap-2" id="export-csv">
                    <Download size={14} />
                    Export CSV
                </button>
            </div>

            {/* Filters */}
            <div className="bg-charcoal border border-white/5 p-4 mb-6 flex flex-col sm:flex-row gap-4">
                <div className="flex items-center gap-2">
                    <Filter size={14} className="text-white/40" />
                    <span className="text-white/40 text-xs uppercase tracking-wider">Filters</span>
                </div>
                <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="input-dark py-2 text-sm"
                    id="filter-status"
                >
                    {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>{s === "all" ? "All Statuses" : s.charAt(0).toUpperCase() + s.slice(1)}</option>
                    ))}
                </select>
                <input
                    type="date"
                    value={filterDate}
                    onChange={(e) => setFilterDate(e.target.value)}
                    className="input-dark py-2 text-sm"
                    id="filter-date"
                />
                {(filterStatus !== "all" || filterDate) && (
                    <button
                        onClick={() => { setFilterStatus("all"); setFilterDate(""); }}
                        className="text-white/40 hover:text-white/70 text-xs transition-colors"
                    >
                        Clear Filters
                    </button>
                )}
            </div>

            {/* Table */}
            <div className="bg-charcoal border border-white/5 overflow-x-auto">
                <table className="w-full admin-table min-w-[800px]">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Contact</th>
                            <th>Service</th>
                            <th>Date & Time</th>
                            <th>Guests</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan={7} className="text-center py-12 text-white/30">Loading reservations…</td>
                            </tr>
                        ) : reservations.length === 0 ? (
                            <tr>
                                <td colSpan={7} className="text-center py-12 text-white/30">No reservations found for current filters.</td>
                            </tr>
                        ) : (
                            reservations.map((r) => (
                                <tr key={r.id}>
                                    <td>
                                        <p className="font-medium text-white/90">{r.name}</p>
                                        <p className="text-white/30 text-xs mt-0.5">{formatDate(r.created_at)}</p>
                                    </td>
                                    <td>
                                        <p className="text-white/70">{r.email}</p>
                                        <p className="text-white/40 text-xs">{r.phone}</p>
                                    </td>
                                    <td>{SERVICE_LABELS[r.service] ?? r.service}</td>
                                    <td>
                                        <p>{formatDate(r.date)}</p>
                                        <p className="text-white/40 text-xs">{formatTime(r.time)}</p>
                                    </td>
                                    <td>{r.guests}</td>
                                    <td>
                                        <span className={`px-2 py-1 text-xs border ${STATUS_COLORS[r.status] ?? ""}`}>
                                            {r.status}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="flex gap-2">
                                            {r.status !== "confirmed" && (
                                                <button
                                                    onClick={() => updateStatus(r.id, "confirmed")}
                                                    disabled={updating === r.id}
                                                    className="text-xs px-2 py-1 bg-green-500/20 text-green-400 border border-green-500/30 hover:bg-green-500/30 transition-colors disabled:opacity-50"
                                                    id={`confirm-${r.id}`}
                                                >
                                                    Confirm
                                                </button>
                                            )}
                                            {r.status !== "cancelled" && (
                                                <button
                                                    onClick={() => updateStatus(r.id, "cancelled")}
                                                    disabled={updating === r.id}
                                                    className="text-xs px-2 py-1 bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30 transition-colors disabled:opacity-50"
                                                    id={`cancel-${r.id}`}
                                                >
                                                    Cancel
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
