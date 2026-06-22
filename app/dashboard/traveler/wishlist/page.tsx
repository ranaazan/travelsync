"use client";

import { DashboardShell } from "@/components/dashboard/shell";
import { LayoutDashboard, CalendarCheck, Heart, Star, Bell, MapPin, Trash2 } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";

const NAV = [
  { href: "/dashboard/traveler", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/traveler/bookings", label: "My Bookings", icon: CalendarCheck },
  { href: "/dashboard/traveler/wishlist", label: "Saved", icon: Heart },
  { href: "/dashboard/traveler/reviews", label: "Reviews", icon: Star },
  { href: "/dashboard/traveler/notifications", label: "Notifications", icon: Bell },
];

const MOCK_WISHLIST = [
  { id: "1", name: "Dubai", country: "UAE", budget: 1800, img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600" },
  { id: "2", name: "Bali", country: "Indonesia", budget: 1400, img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600" },
  { id: "3", name: "Paris", country: "France", budget: 2200, img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600" },
];

export default function WishlistPage() {
  return (
    <DashboardShell items={NAV} title="Traveler">
      <h1 className="text-2xl font-bold">Saved Destinations</h1>
      <p className="text-muted-foreground">Places you&apos;ve bookmarked for later.</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
        {MOCK_WISHLIST.map((d, i) => (
          <motion.div
            key={d.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="rounded-xl border bg-card overflow-hidden group"
          >
            <div className="relative h-44 overflow-hidden">
              <Image
                src={d.img}
                alt={d.name}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <div className="p-4 flex items-center justify-between">
              <div>
                <h3 className="font-semibold">{d.name}</h3>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <MapPin className="h-3 w-3" /> {d.country}
                </p>
                <p className="text-primary font-bold mt-1">{formatCurrency(d.budget)}</p>
              </div>
              <div className="flex flex-col gap-2">
                <Link
                  href="/destinations"
                  className="inline-flex h-9 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground shadow-sm transition-all hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98]"
                >
                  Explore
                </Link>
                <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </DashboardShell>
  );
}
