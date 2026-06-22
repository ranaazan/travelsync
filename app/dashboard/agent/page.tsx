"use client";

import { DashboardShell, StatCard } from "@/components/dashboard/shell";
import { LayoutDashboard, Package, MapPin, Inbox, BarChart3, DollarSign } from "lucide-react";

const NAV = [
  { href: "/dashboard/agent", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/agent/packages", label: "Packages", icon: Package },
  { href: "/dashboard/agent/destinations", label: "Destinations", icon: MapPin },
  { href: "/dashboard/agent/bookings", label: "Bookings", icon: Inbox },
  { href: "/dashboard/agent/analytics", label: "Analytics", icon: BarChart3 },
];

export default function AgentDashboard() {
  return (
    <DashboardShell items={NAV} title="Travel Agent">
      <h1 className="text-2xl font-bold">Agent Dashboard</h1>
      <p className="text-muted-foreground">Manage your packages and incoming bookings.</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        <StatCard label="Revenue (mo)" value="$28.4k" icon={DollarSign} accent />
        <StatCard label="Live Packages" value="12" icon={Package} />
        <StatCard label="Pending Bookings" value="6" icon={Inbox} />
        <StatCard label="Avg Rating" value="4.8★" icon={BarChart3} />
      </div>
      <div className="mt-8 rounded-xl border bg-card p-6">
        <h2 className="font-semibold mb-4">Pending Bookings</h2>
        <p className="text-sm text-muted-foreground">
          Render <code>GET /api/bookings</code> (auto-scoped to <code>agent</code>) and add confirm/reject actions.
        </p>
      </div>
    </DashboardShell>
  );
}
