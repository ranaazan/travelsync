"use client";

import { DashboardShell } from "@/components/dashboard/shell";
import { LayoutDashboard, Users, Package, MapPin, ShieldCheck, BarChart3, Plus } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";

const NAV = [
  { href: "/dashboard/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/admin/users", label: "Users & Agents", icon: Users },
  { href: "/dashboard/admin/destinations", label: "Destinations", icon: MapPin },
  { href: "/dashboard/admin/packages", label: "Packages", icon: Package },
  { href: "/dashboard/admin/reviews", label: "Review Moderation", icon: ShieldCheck },
  { href: "/dashboard/admin/analytics", label: "Analytics", icon: BarChart3 },
];

const MOCK_DESTINATIONS = [
  { id: "1", name: "Dubai", country: "UAE", city: "Dubai", budget: 1800, packages: 5, status: "active", img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400" },
  { id: "2", name: "Paris", country: "France", city: "Paris", budget: 2200, packages: 3, status: "active", img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400" },
  { id: "3", name: "Bali", country: "Indonesia", city: "Ubud", budget: 1400, packages: 7, status: "active", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400" },
  { id: "4", name: "Istanbul", country: "Turkey", city: "Istanbul", budget: 1300, packages: 4, status: "active", img: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=400" },
];

export default function AdminDestinationsPage() {
  return (
    <DashboardShell items={NAV} title="Administrator">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Destinations</h1>
          <p className="text-muted-foreground">Manage all destinations on the platform.</p>
        </div>
        <Button size="sm"><Plus className="h-4 w-4 mr-1" /> Add Destination</Button>
      </div>

      <div className="mt-6 rounded-xl border bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/50">
            <tr>
              {["Destination", "Country", "Budget", "Packages", "Status", "Actions"].map((h) => (
                <th key={h} className="text-left px-4 py-3 font-semibold text-muted-foreground">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {MOCK_DESTINATIONS.map((d, i) => (
              <motion.tr key={d.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}
                className="hover:bg-muted/30 transition-colors"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <Image src={d.img} alt={d.name} width={56} height={36} className="h-9 w-14 rounded-md object-cover" />
                    <span className="font-medium">{d.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{d.city}, {d.country}</td>
                <td className="px-4 py-3 font-medium text-primary">{formatCurrency(d.budget)}</td>
                <td className="px-4 py-3">{d.packages}</td>
                <td className="px-4 py-3">
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 capitalize">{d.status}</span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">Edit</Button>
                    <Button size="sm" variant="outline" className="text-destructive border-destructive/30">Remove</Button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}
