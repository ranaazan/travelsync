"use client";

import { DashboardShell } from "@/components/dashboard/shell";
import { LayoutDashboard, CalendarCheck, Heart, Star, Bell, BookOpen, Package, Info } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/dashboard/traveler", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/traveler/bookings", label: "My Bookings", icon: CalendarCheck },
  { href: "/dashboard/traveler/wishlist", label: "Saved", icon: Heart },
  { href: "/dashboard/traveler/reviews", label: "Reviews", icon: Star },
  { href: "/dashboard/traveler/notifications", label: "Notifications", icon: Bell },
];

const MOCK_NOTIFICATIONS = [
  {
    id: "1", title: "Booking Confirmed", message: "Your Bali Bliss Escape booking (TS-A1B2) has been confirmed by the agent.", type: "booking", read: false, time: "2 hours ago",
  },
  {
    id: "2", title: "Trip Reminder", message: "Your Dubai trip starts in 3 days. Don't forget your travel documents!", type: "info", read: false, time: "1 day ago",
  },
  {
    id: "3", title: "Review Request", message: "How was your Istanbul Heritage trip? Share your experience.", type: "review", read: true, time: "5 days ago",
  },
  {
    id: "4", title: "Booking Update", message: "Your booking reference TS-C3D4 status has changed to Processing.", type: "booking", read: true, time: "1 week ago",
  },
];

const TYPE_ICON = {
  booking: Package,
  review: Star,
  info: Info,
};

const TYPE_COLOR = {
  booking: "bg-sky-500/10 text-sky-600",
  review: "bg-amber-500/10 text-amber-600",
  info: "bg-indigo-500/10 text-indigo-600",
};

export default function NotificationsPage() {
  return (
    <DashboardShell items={NAV} title="Traveler">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Notifications</h1>
          <p className="text-muted-foreground">Stay updated on your bookings and trips.</p>
        </div>
        <button className="text-sm text-primary hover:underline">Mark all as read</button>
      </div>

      <div className="mt-6 space-y-3">
        {MOCK_NOTIFICATIONS.map((n, i) => {
          const Icon = TYPE_ICON[n.type as keyof typeof TYPE_ICON] ?? BookOpen;
          return (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className={cn(
                "rounded-xl border p-4 flex items-start gap-4 bg-card transition-colors",
                !n.read && "border-primary/30 bg-primary/5"
              )}
            >
              <span className={cn("grid place-items-center h-10 w-10 rounded-lg shrink-0", TYPE_COLOR[n.type as keyof typeof TYPE_COLOR] ?? "bg-muted")}>
                <Icon className="h-5 w-5" />
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-sm">{n.title}</p>
                  {!n.read && <span className="h-2 w-2 rounded-full bg-primary shrink-0" />}
                </div>
                <p className="text-sm text-muted-foreground mt-0.5">{n.message}</p>
                <p className="text-xs text-muted-foreground mt-1">{n.time}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </DashboardShell>
  );
}
