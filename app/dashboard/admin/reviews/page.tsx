"use client";

import { DashboardShell } from "@/components/dashboard/shell";
import { LayoutDashboard, Users, Package, MapPin, ShieldCheck, BarChart3, CheckCircle2, XCircle, Star } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const NAV = [
  { href: "/dashboard/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/admin/users", label: "Users & Agents", icon: Users },
  { href: "/dashboard/admin/destinations", label: "Destinations", icon: MapPin },
  { href: "/dashboard/admin/packages", label: "Packages", icon: Package },
  { href: "/dashboard/admin/reviews", label: "Review Moderation", icon: ShieldCheck },
  { href: "/dashboard/admin/analytics", label: "Analytics", icon: BarChart3 },
];

const MOCK_REVIEWS = [
  { id: "1", author: "Ayesha K.", destination: "Bali, Indonesia", rating: 5, comment: "Absolutely magical. The rice terraces and temples are breathtaking. Highly recommend!", status: "pending", date: "2025-06-01" },
  { id: "2", author: "Daniel M.", destination: "Dubai, UAE", rating: 4, comment: "Luxurious trip. The Burj Khalifa visit was a highlight. Food could have been better.", status: "pending", date: "2025-05-28" },
  { id: "3", author: "Sofia R.", destination: "Istanbul, Turkey", rating: 5, comment: "My agent confirmed everything within an hour. Smoothest trip ever. 10/10 would book again.", status: "approved", date: "2025-05-20" },
];

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`h-3.5 w-3.5 ${i < n ? "fill-amber-400 text-amber-400" : "text-muted-foreground/30"}`} />
      ))}
    </div>
  );
}

export default function AdminReviewsPage() {
  return (
    <DashboardShell items={NAV} title="Administrator">
      <h1 className="text-2xl font-bold">Review Moderation</h1>
      <p className="text-muted-foreground">Approve or reject traveler reviews before publishing.</p>

      <div className="mt-6 space-y-4">
        {MOCK_REVIEWS.map((r, i) => (
          <motion.div key={r.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
            className="rounded-xl border bg-card p-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="font-semibold">{r.author}</p>
                  <span className="text-muted-foreground text-sm">→ {r.destination}</span>
                  <Stars n={r.rating} />
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full capitalize ml-auto ${
                    r.status === "approved" ? "bg-emerald-500/15 text-emerald-600" : "bg-amber-500/15 text-amber-600"
                  }`}>{r.status}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">&quot;{r.comment}&quot;</p>
                <p className="text-xs text-muted-foreground mt-2">{new Date(r.date).toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" })}</p>
              </div>
            </div>
            {r.status === "pending" && (
              <div className="flex gap-3 mt-4 pt-4 border-t">
                <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white gap-1">
                  <CheckCircle2 className="h-4 w-4" /> Approve
                </Button>
                <Button size="sm" variant="outline" className="text-destructive border-destructive/30 gap-1">
                  <XCircle className="h-4 w-4" /> Reject
                </Button>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </DashboardShell>
  );
}
