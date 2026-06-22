"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import Link from "next/link";
import { DashboardShell } from "@/components/dashboard/shell";
import { LayoutDashboard, CalendarCheck, Heart, Star, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { formatCurrency, formatDate } from "@/lib/utils";

const NAV = [
  { href: "/dashboard/traveler", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/traveler/bookings", label: "My Bookings", icon: CalendarCheck },
  { href: "/dashboard/traveler/wishlist", label: "Saved", icon: Heart },
  { href: "/dashboard/traveler/reviews", label: "Reviews", icon: Star },
  { href: "/dashboard/traveler/notifications", label: "Notifications", icon: Bell },
];

const STATUS_COLOR: Record<string, string> = {
  pending: "bg-amber-500/15 text-amber-600",
  confirmed: "bg-sky-500/15 text-sky-600",
  processing: "bg-indigo-500/15 text-indigo-600",
  approved: "bg-emerald-500/15 text-emerald-600",
  completed: "bg-emerald-600/15 text-emerald-700",
  rejected: "bg-red-500/15 text-red-600",
  cancelled: "bg-muted text-muted-foreground",
};

interface Booking {
  _id: string; reference: string; status: string; startDate: string; endDate: string;
  travelers: number; costBreakdown: { total: number };
  package?: { name: string; type: string };
}

export default function TravelerBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/bookings");
    const json = await res.json();
    setBookings(json?.data ?? []);
    setLoading(false);
  }
  useEffect(() => { load(); }, []);

  async function cancel(id: string) {
    const res = await fetch(`/api/bookings/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "cancelled" }),
    });
    const json = await res.json();
    if (!res.ok) return toast.error(json.message ?? "Could not cancel");
    toast.success("Booking cancelled");
    load();
  }

  return (
    <DashboardShell items={NAV} title="Traveler">
      <h1 className="text-2xl font-bold">My Bookings</h1>
      <p className="text-muted-foreground">Track, manage and cancel your trips.</p>

      <div className="mt-6 space-y-3">
        {loading
          ? Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-24 w-full rounded-xl" />)
          : bookings.length === 0
          ? <div className="rounded-xl border bg-card p-10 text-center text-muted-foreground">
              No bookings yet. <Link href="/destinations" className="text-primary font-medium">Explore destinations →</Link>
            </div>
          : bookings.map((b, i) => (
              <motion.div
                key={b._id}
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="rounded-xl border bg-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{b.package?.name ?? "Package"}</h3>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full capitalize ${STATUS_COLOR[b.status] ?? "bg-muted"}`}>{b.status}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Ref {b.reference} · {b.travelers} travelers · {formatDate(b.startDate)} → {formatDate(b.endDate)}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <p className="font-bold text-primary">{formatCurrency(b.costBreakdown.total)}</p>
                  {!["completed", "cancelled", "rejected"].includes(b.status) && (
                    <Button variant="outline" size="sm" onClick={() => cancel(b._id)}>Cancel</Button>
                  )}
                </div>
              </motion.div>
            ))}
      </div>
    </DashboardShell>
  );
}
