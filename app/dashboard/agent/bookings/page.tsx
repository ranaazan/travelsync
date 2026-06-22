"use client";

import { DashboardShell } from "@/components/dashboard/shell";
import { LayoutDashboard, Package, MapPin, Inbox, BarChart3 } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { formatCurrency, formatDate } from "@/lib/utils";

const NAV = [
  { href: "/dashboard/agent", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/agent/packages", label: "Packages", icon: Package },
  { href: "/dashboard/agent/destinations", label: "Destinations", icon: MapPin },
  { href: "/dashboard/agent/bookings", label: "Bookings", icon: Inbox },
  { href: "/dashboard/agent/analytics", label: "Analytics", icon: BarChart3 },
];

const MOCK_BOOKINGS = [
  { id: "1", reference: "TS-A1B2C3", traveler: "Ayesha Khan", package: "Bali Bliss Escape", travelers: 2, startDate: "2025-03-15", endDate: "2025-03-21", total: 3190, status: "pending" },
  { id: "2", reference: "TS-D4E5F6", traveler: "Daniel Miller", package: "Dubai Luxury Tour", travelers: 2, startDate: "2025-04-05", endDate: "2025-04-10", total: 5290, status: "confirmed" },
  { id: "3", reference: "TS-G7H8I9", traveler: "Sofia Ruiz", package: "Istanbul Heritage", travelers: 3, startDate: "2025-02-20", endDate: "2025-02-24", total: 3240, status: "completed" },
];

const STATUS_COLOR: Record<string, string> = {
  pending: "bg-amber-500/15 text-amber-600",
  confirmed: "bg-sky-500/15 text-sky-600",
  completed: "bg-emerald-500/15 text-emerald-700",
  rejected: "bg-red-500/15 text-red-600",
  cancelled: "bg-muted text-muted-foreground",
};

export default function AgentBookingsPage() {
  return (
    <DashboardShell items={NAV} title="Travel Agent">
      <h1 className="text-2xl font-bold">Bookings</h1>
      <p className="text-muted-foreground">Review and manage incoming booking requests.</p>

      <div className="mt-6 space-y-3">
        {MOCK_BOOKINGS.map((b, i) => (
          <motion.div key={b.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
            className="rounded-xl border bg-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-semibold">{b.package}</h3>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full capitalize ${STATUS_COLOR[b.status] ?? "bg-muted"}`}>{b.status}</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                {b.reference} · {b.traveler} · {b.travelers} travelers
              </p>
              <p className="text-sm text-muted-foreground">
                {formatDate(b.startDate)} → {formatDate(b.endDate)}
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <p className="font-bold text-primary text-lg">{formatCurrency(b.total)}</p>
              {b.status === "pending" && (
                <>
                  <Button size="sm">Confirm</Button>
                  <Button size="sm" variant="outline" className="text-destructive border-destructive/30">Reject</Button>
                </>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </DashboardShell>
  );
}
