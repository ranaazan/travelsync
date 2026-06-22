"use client";

import { DashboardShell } from "@/components/dashboard/shell";
import { LayoutDashboard, Package, MapPin, Inbox, BarChart3 } from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend,
} from "recharts";
import { formatCurrency } from "@/lib/utils";

const NAV = [
  { href: "/dashboard/agent", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/agent/packages", label: "Packages", icon: Package },
  { href: "/dashboard/agent/destinations", label: "Destinations", icon: MapPin },
  { href: "/dashboard/agent/bookings", label: "Bookings", icon: Inbox },
  { href: "/dashboard/agent/analytics", label: "Analytics", icon: BarChart3 },
];

const REVENUE_DATA = [
  { month: "Aug", revenue: 12400 },
  { month: "Sep", revenue: 18200 },
  { month: "Oct", revenue: 15600 },
  { month: "Nov", revenue: 22100 },
  { month: "Dec", revenue: 28400 },
  { month: "Jan", revenue: 24800 },
];

const BOOKING_DATA = [
  { package: "Bali Bliss", bookings: 24, revenue: 33576 },
  { package: "Dubai Luxury", bookings: 18, revenue: 37782 },
  { package: "Istanbul", bookings: 31, revenue: 27869 },
];

export default function AgentAnalyticsPage() {
  return (
    <DashboardShell items={NAV} title="Travel Agent">
      <h1 className="text-2xl font-bold">Analytics</h1>
      <p className="text-muted-foreground">Performance overview of your packages.</p>

      <div className="mt-6 grid lg:grid-cols-2 gap-6">
        <div className="rounded-xl border bg-card p-6">
          <h2 className="font-semibold mb-4">Monthly Revenue</h2>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={REVENUE_DATA}>
              <defs>
                <linearGradient id="agentRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(199 89% 48%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(199 89% 48%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="month" className="text-xs" />
              <YAxis tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} className="text-xs" />
              <Tooltip formatter={(v: number) => formatCurrency(v)} />
              <Area type="monotone" dataKey="revenue" stroke="hsl(199 89% 48%)" fill="url(#agentRev)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-xl border bg-card p-6">
          <h2 className="font-semibold mb-4">Bookings by Package</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={BOOKING_DATA}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="package" className="text-xs" />
              <YAxis className="text-xs" />
              <Tooltip />
              <Legend />
              <Bar dataKey="bookings" fill="hsl(199 89% 48%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </DashboardShell>
  );
}
