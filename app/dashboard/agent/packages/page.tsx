"use client";

import { useState } from "react";
import { DashboardShell } from "@/components/dashboard/shell";
import { LayoutDashboard, Package, MapPin, Inbox, BarChart3, Plus, Star } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";

const NAV = [
  { href: "/dashboard/agent", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/agent/packages", label: "Packages", icon: Package },
  { href: "/dashboard/agent/destinations", label: "Destinations", icon: MapPin },
  { href: "/dashboard/agent/bookings", label: "Bookings", icon: Inbox },
  { href: "/dashboard/agent/analytics", label: "Analytics", icon: BarChart3 },
];

const MOCK_PACKAGES = [
  { id: "1", name: "Bali Bliss Escape", type: "Premium", nights: 6, price: 1399, status: "active", bookings: 24, rating: 4.8, img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400" },
  { id: "2", name: "Dubai Luxury Tour", type: "Luxury", nights: 5, price: 2099, status: "active", bookings: 18, rating: 4.9, img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400" },
  { id: "3", name: "Istanbul Heritage", type: "Standard", nights: 4, price: 899, status: "active", bookings: 31, rating: 4.6, img: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=400" },
];

const STATUS_COLOR: Record<string, string> = {
  active: "bg-emerald-500/15 text-emerald-600",
  inactive: "bg-muted text-muted-foreground",
  draft: "bg-amber-500/15 text-amber-600",
};

export default function AgentPackagesPage() {
  const [packages] = useState(MOCK_PACKAGES);

  return (
    <DashboardShell items={NAV} title="Travel Agent">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">My Packages</h1>
          <p className="text-muted-foreground">Manage your travel packages.</p>
        </div>
        <Button size="sm">
          <Plus className="h-4 w-4 mr-1" /> New Package
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
        {packages.map((p, i) => (
          <motion.div key={p.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
            <Card className="overflow-hidden h-full">
              <div className="relative h-44">
                <Image src={p.img} alt={p.name} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                <span className={`absolute top-2 left-2 text-xs font-bold px-2.5 py-0.5 rounded-full capitalize ${STATUS_COLOR[p.status]}`}>
                  {p.status}
                </span>
              </div>
              <CardContent className="pt-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{p.type}</p>
                    <h3 className="font-semibold mt-0.5">{p.name}</h3>
                    <p className="text-sm text-muted-foreground">{p.nights} nights</p>
                  </div>
                  <p className="font-bold text-primary">{formatCurrency(p.price)}</p>
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t text-sm text-muted-foreground">
                  <span className="flex items-center gap-1"><Star className="h-3.5 w-3.5 text-amber-400" /> {p.rating}</span>
                  <span>{p.bookings} bookings</span>
                  <Button size="sm" variant="outline">Edit</Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </DashboardShell>
  );
}
