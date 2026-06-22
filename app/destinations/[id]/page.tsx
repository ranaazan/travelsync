"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import { MapPin, Star, Calendar, Sparkles } from "lucide-react";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/sections";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { BookingModal } from "@/components/booking/booking-modal";
import { formatCurrency } from "@/lib/utils";
import type { Destination, TravelPackage } from "@/types";

export default function DestinationDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [destination, setDestination] = useState<Destination | null>(null);
  const [packages, setPackages] = useState<TravelPackage[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<TravelPackage | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`/api/destinations/${id}`);
        const json = await res.json();
        setDestination(json?.data?.destination ?? null);
        setPackages(json?.data?.packages ?? []);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) {
    return (
      <main className="min-h-screen">
        <Navbar />
        <div className="container pt-32 space-y-4">
          <Skeleton className="h-80 w-full rounded-2xl" />
          <Skeleton className="h-8 w-1/3" />
          <Skeleton className="h-4 w-2/3" />
        </div>
      </main>
    );
  }

  if (!destination) {
    return (
      <main className="min-h-screen">
        <Navbar />
        <div className="container pt-40 text-center">
          <h1 className="text-2xl font-bold">Destination not found</h1>
          <p className="text-muted-foreground mt-2">It may have been removed or the link is invalid.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero image */}
      <section className="relative h-[60vh] mt-0">
        <Image
          src={destination.images?.[0] ?? "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1600"}
          alt={destination.name}
          fill
          sizes="100vw"
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="container relative h-full flex items-end pb-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="glass rounded-full px-3 py-1 text-sm font-semibold inline-flex items-center gap-1">
              <Star className="h-4 w-4 text-accent" /> {destination.rating?.toFixed(1)} ({destination.reviewCount} reviews)
            </span>
            <h1 className="text-5xl font-bold mt-3">{destination.name}</h1>
            <p className="flex items-center gap-1 text-muted-foreground mt-2">
              <MapPin className="h-4 w-4" /> {destination.city}, {destination.country}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="container py-12 grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div>
            <h2 className="text-2xl font-bold mb-3">About</h2>
            <p className="text-muted-foreground leading-relaxed">{destination.description}</p>
          </div>

          {destination.attractions?.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold mb-3 flex items-center gap-2"><Sparkles className="h-5 w-5 text-accent" /> Top Attractions</h2>
              <div className="flex flex-wrap gap-2">
                {destination.attractions.map((a) => (
                  <span key={a} className="rounded-full bg-muted px-4 py-1.5 text-sm">{a}</span>
                ))}
              </div>
            </div>
          )}

          <div>
            <h2 className="text-2xl font-bold mb-4">Available Packages</h2>
            {packages.length === 0 ? (
              <p className="text-muted-foreground text-sm">No packages yet for this destination.</p>
            ) : (
              <div className="space-y-4">
                {packages.map((p) => (
                  <motion.div key={p._id} whileHover={{ scale: 1.01 }}>
                    <Card>
                      <CardContent className="pt-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                        <div>
                          <span className="bg-accent text-accent-foreground rounded-full px-2.5 py-0.5 text-xs font-bold capitalize">{p.type}</span>
                          <h3 className="font-semibold text-lg mt-2">{p.name}</h3>
                          <p className="text-sm text-muted-foreground">{p.durationNights} nights · {p.hotel} · {p.meals}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-2xl font-bold text-primary">{formatCurrency(p.price)}</p>
                          <Button size="sm" className="mt-2" onClick={() => setSelected(p)}>Book now</Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-4">
          <Card>
            <CardContent className="pt-6 space-y-3">
              <Info icon={Calendar} label="Best season" value={destination.bestSeason} />
              <Info icon={MapPin} label="Country" value={destination.country} />
              <div className="border-t pt-3">
                <p className="text-sm text-muted-foreground">Estimated budget</p>
                <p className="text-2xl font-bold text-primary">{formatCurrency(destination.estimatedBudget)}</p>
              </div>
            </CardContent>
          </Card>
        </aside>
      </section>

      <Footer />
      <BookingModal pkg={selected} open={!!selected} onClose={() => setSelected(null)} />
    </main>
  );
}

function Info({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid place-items-center h-9 w-9 rounded-lg bg-primary/10 text-primary"><Icon className="h-4 w-4" /></span>
      <div><p className="text-xs text-muted-foreground">{label}</p><p className="font-medium text-sm">{value}</p></div>
    </div>
  );
}
