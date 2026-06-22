"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { DashboardShell, StatCard } from "@/components/dashboard/shell";
import { LayoutDashboard, CalendarCheck, Heart, Star, Bell, Plane, MapPin, Clock } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { formatCurrency, formatDate } from "@/lib/utils";

const NAV = [
  { href: "/dashboard/traveler", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/traveler/bookings", label: "My Bookings", icon: CalendarCheck },
  { href: "/dashboard/traveler/wishlist", label: "Saved", icon: Heart },
  { href: "/dashboard/traveler/reviews", label: "Reviews", icon: Star },
  { href: "/dashboard/traveler/notifications", label: "Notifications", icon: Bell },
];

const STATUS_COLOR: Record<string, string> = {
  pending:    "bg-amber-500/15 text-amber-600",
  confirmed:  "bg-sky-500/15 text-sky-600",
  processing: "bg-indigo-500/15 text-indigo-600",
  approved:   "bg-emerald-500/15 text-emerald-600",
  completed:  "bg-emerald-600/15 text-emerald-700",
  rejected:   "bg-red-500/15 text-red-600",
  cancelled:  "bg-muted text-muted-foreground",
};

interface Booking {
  _id: string;
  reference: string;
  status: string;
  startDate: string;
  endDate: string;
  travelers: number;
  hotelTier: string;
  costBreakdown: { total: number };
  package?: { name: string; type: string; images: string[] };
}

export default function TravelerDashboard() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/bookings")
      .then((r) => r.json())
      .then((json) => setBookings(json?.data ?? []))
      .finally(() => setLoading(false));
  }, []);

  const upcoming = bookings.filter(
    (b) =>
      !["cancelled", "rejected", "completed"].includes(b.status) &&
      new Date(b.startDate) >= new Date()
  );
  const completed = bookings.filter((b) => b.status === "completed");
  const active    = bookings.filter((b) => ["confirmed", "approved", "processing"].includes(b.status));

  return (
    <DashboardShell items={NAV} title="Traveler">
      <h1 className="text-2xl font-bold">Welcome back 👋</h1>
      <p className="text-muted-foreground">Here's what's happening with your trips.</p>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-28 rounded-xl" />)
        ) : (
          <>
            <StatCard label="Active Bookings"  value={String(active.length)}    icon={Plane}         accent />
            <StatCard label="Upcoming Trips"   value={String(upcoming.length)}  icon={CalendarCheck} />
            <StatCard label="Completed Trips"  value={String(completed.length)} icon={Star}          />
            <StatCard label="Total Bookings"   value={String(bookings.length)}  icon={Bell}          />
          </>
        )}
      </div>

      {/* Upcoming trips */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Upcoming Trips</h2>
          <Link href="/dashboard/traveler/bookings">
            <Button variant="outline" size="sm">View all</Button>
          </Link>
        </div>

        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 2 }).map((_, i) => <Skeleton key={i} className="h-28 rounded-xl" />)}
          </div>
        ) : upcoming.length === 0 ? (
          <div className="rounded-xl border bg-card p-10 text-center">
            <Plane className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
            <p className="font-medium">No upcoming trips yet</p>
            <p className="text-muted-foreground text-sm mt-1">
              Start planning your next adventure
            </p>
            <Link href="/destinations" className="mt-4 inline-block">
              <Button>Explore destinations</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {upcoming.map((b, i) => (
              <motion.div
                key={b._id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="rounded-xl border bg-card p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between"
              >
                {/* Package image */}
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 rounded-lg overflow-hidden bg-muted shrink-0">
                    {b.package?.images?.[0] ? (
                      <img
                        src={b.package.images[0]}
                        alt={b.package.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="h-full w-full grid place-items-center">
                        <Plane className="h-6 w-6 text-muted-foreground" />
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">{b.package?.name ?? "Travel Package"}</h3>
                      <span
                        className={`text-xs font-medium px-2 py-0.5 rounded-full capitalize ${
                          STATUS_COLOR[b.status] ?? "bg-muted"
                        }`}
                      >
                        {b.status}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                      <Clock className="h-3 w-3" />
                      {formatDate(b.startDate)} → {formatDate(b.endDate)}
                    </p>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {b.travelers} traveler{b.travelers > 1 ? "s" : ""} · {b.hotelTier}
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <p className="text-xs text-muted-foreground">Ref: {b.reference}</p>
                  <p className="text-xl font-bold text-primary mt-1">
                    {formatCurrency(b.costBreakdown.total)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Recent bookings */}
      {!loading && bookings.length > 0 && (
        <div className="mt-8">
          <h2 className="text-lg font-semibold mb-4">Recent Bookings</h2>
          <div className="rounded-xl border bg-card overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left px-4 py-3 font-medium">Package</th>
                  <th className="text-left px-4 py-3 font-medium hidden sm:table-cell">Date</th>
                  <th className="text-left px-4 py-3 font-medium">Status</th>
                  <th className="text-right px-4 py-3 font-medium">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {bookings.slice(0, 5).map((b) => (
                  <tr key={b._id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3 font-medium">{b.package?.name ?? "Package"}</td>
                    <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell">
                      {formatDate(b.startDate)}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-1 rounded-full capitalize font-medium ${STATUS_COLOR[b.status] ?? "bg-muted"}`}>
                        {b.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right font-semibold text-primary">
                      {formatCurrency(b.costBreakdown.total)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}