"use client";

import { DashboardShell } from "@/components/dashboard/shell";
import { LayoutDashboard, Users, Package, MapPin, ShieldCheck, BarChart3 } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/dashboard/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/admin/users", label: "Users & Agents", icon: Users },
  { href: "/dashboard/admin/destinations", label: "Destinations", icon: MapPin },
  { href: "/dashboard/admin/packages", label: "Packages", icon: Package },
  { href: "/dashboard/admin/reviews", label: "Review Moderation", icon: ShieldCheck },
  { href: "/dashboard/admin/analytics", label: "Analytics", icon: BarChart3 },
];

const MOCK_USERS = [
  { id: "1", name: "Ayesha Khan", email: "ayesha@example.com", role: "traveler", approved: true, joined: "Jan 2025" },
  { id: "2", name: "Daniel Miller", email: "daniel@travelco.com", role: "agent", approved: true, joined: "Nov 2024" },
  { id: "3", name: "Sofia Ruiz", email: "sofia@example.com", role: "traveler", approved: true, joined: "Mar 2025" },
  { id: "4", name: "Ahmed Hassan", email: "ahmed@tourpro.com", role: "agent", approved: false, joined: "Jun 2025" },
];

const ROLE_COLOR: Record<string, string> = {
  traveler: "bg-sky-500/15 text-sky-600",
  agent: "bg-violet-500/15 text-violet-600",
  admin: "bg-rose-500/15 text-rose-600",
};

export default function AdminUsersPage() {
  return (
    <DashboardShell items={NAV} title="Administrator">
      <h1 className="text-2xl font-bold">Users &amp; Agents</h1>
      <p className="text-muted-foreground">Manage platform users and approve travel agents.</p>

      <div className="mt-6 rounded-xl border bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/50">
            <tr>
              {["Name", "Email", "Role", "Status", "Joined", "Actions"].map((h) => (
                <th key={h} className="text-left px-4 py-3 font-semibold text-muted-foreground">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {MOCK_USERS.map((u, i) => (
              <motion.tr key={u.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}
                className="hover:bg-muted/30 transition-colors"
              >
                <td className="px-4 py-3 font-medium">{u.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{u.email}</td>
                <td className="px-4 py-3">
                  <span className={cn("text-xs font-semibold px-2 py-0.5 rounded-full capitalize", ROLE_COLOR[u.role])}>{u.role}</span>
                </td>
                <td className="px-4 py-3">
                  <span className={cn("text-xs font-semibold px-2 py-0.5 rounded-full", u.approved ? "bg-emerald-500/15 text-emerald-600" : "bg-amber-500/15 text-amber-600")}>
                    {u.approved ? "Active" : "Pending"}
                  </span>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{u.joined}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    {!u.approved && <Button size="sm">Approve</Button>}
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
