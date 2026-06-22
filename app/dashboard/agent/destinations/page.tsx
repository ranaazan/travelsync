"use client";

import { DashboardShell } from "@/components/dashboard/shell";
import { LayoutDashboard, Package, MapPin, Inbox, BarChart3 } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";

const NAV = [
  { href: "/dashboard/agent", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/agent/packages", label: "Packages", icon: Package },
  { href: "/dashboard/agent/destinations", label: "Destinations", icon: MapPin },
  { href: "/dashboard/agent/bookings", label: "Bookings", icon: Inbox },
  { href: "/dashboard/agent/analytics", label: "Analytics", icon: BarChart3 },
];

const MOCK_DESTINATIONS = [
  { id: "1", name: "Bali", country: "Indonesia", city: "Ubud", budget: 1400, packages: 3, img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400" },
  { id: "2", name: "Dubai", country: "UAE", city: "Dubai", budget: 1800, packages: 2, img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400" },
  { id: "3", name: "Istanbul", country: "Turkey", city: "Istanbul", budget: 1300, packages: 1, img: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=400" },
];

export default function AgentDestinationsPage() {
  return (
    <DashboardShell items={NAV} title="Travel Agent">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Destinations</h1>
          <p className="text-muted-foreground">Destinations covered by your packages.</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
        {MOCK_DESTINATIONS.map((d, i) => (
          <motion.div key={d.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
            className="rounded-xl border bg-card overflow-hidden group"
          >
            <div className="relative h-44 overflow-hidden">
              <Image src={d.img} alt={d.name} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-lg">{d.name}</h3>
              <p className="text-sm text-muted-foreground flex items-center gap-1">
                <MapPin className="h-3 w-3" /> {d.city}, {d.country}
              </p>
              <div className="flex items-center justify-between mt-3">
                <div>
                  <p className="text-xs text-muted-foreground">Est. budget</p>
                  <p className="font-bold text-primary">{formatCurrency(d.budget)}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">Your packages</p>
                  <p className="font-semibold">{d.packages}</p>
                </div>
              </div>
              <Button size="sm" variant="outline" className="w-full mt-3">View packages</Button>
            </div>
          </motion.div>
        ))}
      </div>
    </DashboardShell>
  );
}
