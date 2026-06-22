"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Search, MapPin, Star } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
      </div>

      <div className="container pt-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm font-medium mb-6">
            <Star className="h-4 w-4 text-accent" /> Rated 4.9 by 12,000+ travelers
          </span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05]">
            Plan less. <span className="text-primary">Travel more.</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl">
            Discover handpicked destinations, compare packages side-by-side, estimate
            your full trip cost in seconds, and book with verified agents.
          </p>

          <div className="mt-8 glass rounded-2xl p-2 flex flex-col sm:flex-row gap-2 max-w-xl">
            <div className="flex items-center gap-2 flex-1 px-3">
              <MapPin className="h-5 w-5 text-muted-foreground" />
              <input
                placeholder="Where do you want to go?"
                className="bg-transparent w-full py-2.5 outline-none text-sm"
              />
            </div>
            <Link href="/destinations">
              <Button size="lg" className="w-full sm:w-auto">
                <Search className="h-4 w-4" /> Explore
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
