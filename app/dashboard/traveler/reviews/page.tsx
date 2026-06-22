"use client";

import { DashboardShell } from "@/components/dashboard/shell";
import { LayoutDashboard, CalendarCheck, Heart, Star, Bell } from "lucide-react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const NAV = [
  { href: "/dashboard/traveler", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/traveler/bookings", label: "My Bookings", icon: CalendarCheck },
  { href: "/dashboard/traveler/wishlist", label: "Saved", icon: Heart },
  { href: "/dashboard/traveler/reviews", label: "Reviews", icon: Star },
  { href: "/dashboard/traveler/notifications", label: "Notifications", icon: Bell },
];

const MOCK_REVIEWS = [
  {
    id: "1", destination: "Bali, Indonesia", rating: 5,
    comment: "Absolutely magical. The rice terraces and temples are breathtaking.",
    date: "2025-11-14",
  },
  {
    id: "2", destination: "Dubai, UAE", rating: 4,
    comment: "Luxurious trip overall. Burj Khalifa visit was a highlight.",
    date: "2025-08-03",
  },
];

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`h-4 w-4 ${i < n ? "fill-amber-400 text-amber-400" : "text-muted-foreground/30"}`} />
      ))}
    </div>
  );
}

export default function ReviewsPage() {
  return (
    <DashboardShell items={NAV} title="Traveler">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">My Reviews</h1>
          <p className="text-muted-foreground">Share your travel experiences.</p>
        </div>
        <Button size="sm">Write a review</Button>
      </div>

      <div className="mt-6 space-y-4">
        {MOCK_REVIEWS.map((r, i) => (
          <motion.div key={r.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
            <Card>
              <CardContent className="pt-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold">{r.destination}</h3>
                    <Stars n={r.rating} />
                    <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{r.comment}</p>
                    <p className="text-xs text-muted-foreground mt-2">{new Date(r.date).toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" })}</p>
                  </div>
                  <Button variant="ghost" size="sm">Edit</Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}

        {MOCK_REVIEWS.length === 0 && (
          <div className="rounded-xl border bg-card p-10 text-center text-muted-foreground">
            No reviews yet. Book a trip and share your experience!
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
