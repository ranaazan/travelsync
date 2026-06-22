"use client";

import { DashboardShell, StatCard } from "@/components/dashboard/shell";
import { LayoutDashboard, Users, Package, MapPin, DollarSign, ShieldCheck, BarChart3 } from "lucide-react";

const NAV = [
  { href: "/dashboard/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/admin/users", label: "Users & Agents", icon: Users },
  { href: "/dashboard/admin/destinations", label: "Destinations", icon: MapPin },
  { href: "/dashboard/admin/packages", label: "Packages", icon: Package },
  { href: "/dashboard/admin/reviews", label: "Review Moderation", icon: ShieldCheck },
  { href: "/dashboard/admin/analytics", label: "Analytics", icon: BarChart3 },
];

export default function AdminDashboard() {
  return (
    <DashboardShell items={NAV} title="Administrator">
      <h1 className="text-2xl font-bold">Admin Control Center</h1>
      <p className="text-muted-foreground">Platform-wide metrics and management.</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        <StatCard label="Total Users" value="12,480" icon={Users} accent />
        <StatCard label="Active Agents" value="352" icon={ShieldCheck} />
        <StatCard label="Total Bookings" value="9,104" icon={Package} />
        <StatCard label="Total Revenue" value="$1.2M" icon={DollarSign} />
      </div>
      <div className="mt-8 rounded-xl border bg-card p-6">
        <h2 className="font-semibold mb-4">Monthly Revenue</h2>
        <p className="text-sm text-muted-foreground">
          Drop a Recharts <code>AreaChart</code> here, fed by an aggregation on the Booking collection.
        </p>
      </div>
    </DashboardShell>
  );
}
