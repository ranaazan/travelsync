"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import { Search, MapPin, Star, SlidersHorizontal } from "lucide-react";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/sections";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { formatCurrency } from "@/lib/utils";
import type { Destination } from "@/types";

export default function DestinationsPage() {
  const [items, setItems] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("rating");
  const [maxBudget, setMaxBudget] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (sort) params.set("sort", sort);
    if (maxBudget) params.set("maxBudget", maxBudget);
    try {
      const res = await fetch(`/api/destinations?${params.toString()}`);
      const json = await res.json();
      setItems(json?.data?.items ?? []);
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, [search, sort, maxBudget]);

  useEffect(() => { load(); }, [load]);

  return (
    <main className="min-h-screen">
      <Navbar />
      <section className="container pt-32 pb-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-bold">Explore Destinations</h1>
          <p className="text-muted-foreground mt-2">Find your next adventure from our curated list.</p>
        </motion.div>

        {/* Filter bar */}
        <div className="glass rounded-2xl p-3 mt-8 flex flex-col md:flex-row gap-3">
          <div className="flex items-center gap-2 flex-1 px-3">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search city, country…"
              className="bg-transparent w-full py-2 outline-none text-sm"
            />
          </div>
          <Input
            type="number" placeholder="Max budget ($)"
            value={maxBudget} onChange={(e) => setMaxBudget(e.target.value)}
            className="md:w-44"
          />
          <select
            value={sort} onChange={(e) => setSort(e.target.value)}
            className="rounded-lg border bg-background px-3 py-2 text-sm md:w-44"
          >
            <option value="rating">Top rated</option>
            <option value="budgetAsc">Budget: low to high</option>
            <option value="budgetDesc">Budget: high to low</option>
            <option value="newest">Newest</option>
          </select>
          <Button onClick={load}><SlidersHorizontal className="h-4 w-4" /> Apply</Button>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => (
                <Card key={i} className="overflow-hidden">
                  <Skeleton className="h-56 w-full rounded-none" />
                  <CardContent className="pt-5 space-y-3">
                    <Skeleton className="h-5 w-1/2" />
                    <Skeleton className="h-4 w-1/3" />
                  </CardContent>
                </Card>
              ))
            : items.map((d, i) => (
                <motion.div
                  key={d._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ y: -8 }}
                >
                  <Link href={`/destinations/${d._id}`}>
                    <Card className="overflow-hidden group cursor-pointer">
                      <div className="relative h-56 overflow-hidden">
                        <Image
                          src={d.images?.[0] ?? "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800"}
                          alt={d.name}
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <span className="absolute top-3 right-3 glass rounded-full px-3 py-1 text-xs font-semibold flex items-center gap-1">
                          <Star className="h-3 w-3 text-accent" /> {d.rating?.toFixed(1) ?? "—"}
                        </span>
                      </div>
                      <CardContent className="pt-5">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-semibold text-lg">{d.name}</h3>
                            <p className="text-sm text-muted-foreground flex items-center gap-1">
                              <MapPin className="h-3 w-3" /> {d.city}, {d.country}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-muted-foreground">from</p>
                            <p className="font-bold text-primary">{formatCurrency(d.estimatedBudget)}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
        </div>

        {!loading && items.length === 0 && (
          <div className="text-center py-20">
            <p className="text-lg font-medium">No destinations found.</p>
            <p className="text-muted-foreground text-sm mt-1">
              If your database is empty, run <code className="bg-muted px-1.5 py-0.5 rounded">npm run seed</code> first.
            </p>
          </div>
        )}
      </section>
      <Footer />
    </main>
  );
}
