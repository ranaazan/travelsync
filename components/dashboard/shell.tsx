"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { motion } from "framer-motion";
import { Plane, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export interface NavItem { href: string; label: string; icon: React.ElementType; }

export function DashboardShell({
  items, title, children,
}: { items: NavItem[]; title: string; children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="min-h-screen flex bg-muted/20">
      <aside className="hidden md:flex w-64 flex-col border-r bg-card p-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg px-2 py-3">
          <span className="grid place-items-center h-8 w-8 rounded-lg bg-primary text-primary-foreground"><Plane className="h-4 w-4" /></span>
          TravelSync
        </Link>
        <p className="text-xs uppercase tracking-wider text-muted-foreground px-2 mt-4 mb-2">{title}</p>
        <nav className="flex-1 space-y-1">
          {items.map((it) => {
            const active = pathname === it.href;
            return (
              <Link key={it.href} href={it.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  active ? "bg-primary text-primary-foreground" : "hover:bg-muted"
                )}>
                <it.icon className="h-4 w-4" /> {it.label}
              </Link>
            );
          })}
        </nav>
        <Button variant="ghost" className="justify-start" onClick={() => signOut({ callbackUrl: "/" })}>
          <LogOut className="h-4 w-4" /> Logout
        </Button>
      </aside>
      <motion.main
        initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }} className="flex-1 p-6 md:p-8 overflow-y-auto"
      >
        {children}
      </motion.main>
    </div>
  );
}

export function StatCard({ label, value, icon: Icon, accent }: { label: string; value: string; icon: React.ElementType; accent?: boolean }) {
  return (
    <motion.div whileHover={{ y: -4 }} className={cn("rounded-xl border p-5 bg-card", accent && "bg-primary text-primary-foreground border-primary")}>
      <div className="flex items-center justify-between">
        <p className={cn("text-sm", accent ? "text-primary-foreground/80" : "text-muted-foreground")}>{label}</p>
        <Icon className="h-5 w-5 opacity-70" />
      </div>
      <p className="text-3xl font-bold mt-2">{value}</p>
    </motion.div>
  );
}
