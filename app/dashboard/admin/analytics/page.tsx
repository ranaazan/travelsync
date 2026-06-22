"use client";

import { DashboardShell } from "@/components/dashboard/shell";
import { LayoutDashboard, Users, Package, MapPin, ShieldCheck, BarChart3 } from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend, PieChart, Pie, Cell,
} from "recharts";
import { formatCurrency } from "@/lib/utils";

const NAV = [
  { href: "/dashboard/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/admin/users", label: "Users & Agents", icon: Users },
  { href: "/dashboard/admin/destinations", label: "Destinations", icon: MapPin },
  { href: "/dashboard/admin/packages", label: "Packages", icon: Package },
  { href: "/dashboard/admin/reviews", label: "Review Moderation", icon: ShieldCheck },
  { href: "/dashboard/admin/analytics", label: "Analytics", icon: BarChart3 },
];

const REVENUE_DATA = [
  { month: "Jan", revenue: 82000, bookings: 210 },
  { month: "Feb", revenue: 96000, bookings: 245 },
  { month: "Mar", revenue: 110000, bookings: 280 },
  { month: "Apr", revenue: 125000, bookings: 310 },
  { month: "May", revenue: 108000, bookings: 270 },
  { month: "Jun", revenue: 135000, bookings: 340 },
];

const ROLE_DATA = [
  { name: "Travelers", value: 11840 },
  { name: "Agents", value: 352 },
  { name: "Admins", value: 12 },
];

const PIE_COLORS = ["hsl(199 89% 48%)", "hsl(24 95% 53%)", "hsl(160 84% 39%)"];

export default function AdminAnalyticsPage() {
  return (
    <DashboardShell items={NAV} title="Administrator">
      <h1 className="text-2xl font-bold">Platform Analytics</h1>
      <p className="text-muted-foreground">Platform-wide performance metrics and growth.</p>

      <div className="mt-6 grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-xl border bg-card p-6">
          <h2 className="font-semibold mb-4">Monthly Revenue &amp; Bookings</h2>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={REVENUE_DATA}>
              <defs>
                <linearGradient id="adminRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(199 89% 48%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(199 89% 48%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="month" className="text-xs" />
              <YAxis yAxisId="left" tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} className="text-xs" />
              <YAxis yAxisId="right" orientation="right" className="text-xs" />
              <Tooltip formatter={(v: number, name: string) => name === "revenue" ? formatCurrency(v) : v} />
              <Legend />
              <Area yAxisId="left" type="monotone" dataKey="revenue" stroke="hsl(199 89% 48%)" fill="url(#adminRev)" strokeWidth={2} />
              <Area yAxisId="right" type="monotone" dataKey="bookings" stroke="hsl(24 95% 53%)" fill="none" strokeWidth={2} strokeDasharray="4 4" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-xl border bg-card p-6 flex flex-col items-center">
          <h2 className="font-semibold mb-4 self-start">User Breakdown</h2>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={ROLE_DATA} dataKey="value" innerRadius={50} outerRadius={80} paddingAngle={4}>
                {ROLE_DATA.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-col gap-1.5 mt-2 w-full">
            {ROLE_DATA.map((d, i) => (
              <div key={d.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full" style={{ background: PIE_COLORS[i] }} />
                  <span className="text-muted-foreground">{d.name}</span>
                </div>
                <span className="font-semibold">{d.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-xl border bg-card p-6">
        <h2 className="font-semibold mb-4">Bookings by Month</h2>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={REVENUE_DATA}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis dataKey="month" className="text-xs" />
            <YAxis className="text-xs" />
            <Tooltip />
            <Bar dataKey="bookings" fill="hsl(199 89% 48%)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </DashboardShell>
  );
}
