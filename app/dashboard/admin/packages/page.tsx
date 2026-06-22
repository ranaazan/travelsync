"use client";

import { DashboardShell } from "@/components/dashboard/shell";
import { LayoutDashboard, Users, Package, MapPin, ShieldCheck, BarChart3, Plus } from "lucide-react";
import { motion } from "framer-motion";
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

const MOCK_PACKAGES = [
  { id: "1", name: "Bali Bliss Escape", agent: "Tourco Agency", destination: "Bali", type: "Premium", price: 1399, status: "active" },
  { id: "2", name: "Dubai Luxury Tour", agent: "LuxTravel Ltd", destination: "Dubai", type: "Luxury", price: 2099, status: "active" },
  { id: "3", name: "Istanbul Heritage", agent: "Heritage Tours", destination: "Istanbul", type: "Standard", price: 899, status: "active" },
  { id: "4", name: "Swiss Alps Winter", agent: "Alpine Escapes", destination: "Switzerland", type: "Luxury", price: 3499, status: "draft" },
];

const TYPE_COLOR: Record<string, string> = {
  Economy: "bg-slate-500/15 text-slate-600",
  Standard: "bg-sky-500/15 text-sky-600",
  Premium: "bg-violet-500/15 text-violet-600",
  Luxury: "bg-amber-500/15 text-amber-600",
};

export default function AdminPackagesPage() {
  return (
    <DashboardShell items={NAV} title="Administrator">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Packages</h1>
          <p className="text-muted-foreground">Oversee all travel packages on the platform.</p>
        </div>
        <Button size="sm"><Plus className="h-4 w-4 mr-1" /> New Package</Button>
      </div>

      <div className="mt-6 rounded-xl border bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/50">
            <tr>
              {["Package", "Agent", "Destination", "Type", "Price", "Status", "Actions"].map((h) => (
                <th key={h} className="text-left px-4 py-3 font-semibold text-muted-foreground">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {MOCK_PACKAGES.map((p, i) => (
              <motion.tr key={p.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}
                className="hover:bg-muted/30 transition-colors"
              >
                <td className="px-4 py-3 font-medium">{p.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{p.agent}</td>
                <td className="px-4 py-3 text-muted-foreground">{p.destination}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${TYPE_COLOR[p.type] ?? "bg-muted"}`}>{p.type}</span>
                </td>
                <td className="px-4 py-3 font-semibold text-primary">{formatCurrency(p.price)}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full capitalize ${p.status === "active" ? "bg-emerald-500/15 text-emerald-600" : "bg-amber-500/15 text-amber-600"}`}>
                    {p.status}
                  </span>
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
