"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Reveal, stagger, fadeUp } from "@/components/providers/motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatCurrency } from "@/lib/utils";
import {
  Star, ShieldCheck, Headphones, Wallet, Globe2, MapPin, Quote,
} from "lucide-react";

const DESTINATIONS = [
  { name: "Dubai", country: "UAE", budget: 1800, img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800", rating: 4.9 },
  { name: "Paris", country: "France", budget: 2200, img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800", rating: 4.8 },
  { name: "Bali", country: "Indonesia", budget: 1400, img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800", rating: 4.9 },
  { name: "Istanbul", country: "Turkey", budget: 1300, img: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800", rating: 4.7 },
  { name: "Switzerland", country: "Switzerland", budget: 3100, img: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=800", rating: 5.0 },
  { name: "London", country: "UK", budget: 2400, img: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800", rating: 4.6 },
];

const PACKAGES = [
  { name: "Bali Bliss Escape", type: "Premium", nights: 6, price: 1399, img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800" },
  { name: "Dubai Luxury Tour", type: "Luxury", nights: 5, price: 2099, img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800" },
  { name: "Istanbul Heritage", type: "Standard", nights: 4, price: 899, img: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800" },
];

const WHY = [
  { icon: Wallet, title: "Transparent Pricing", desc: "See every line item — hotels, transport, tax — before you pay a cent." },
  { icon: ShieldCheck, title: "Verified Agents", desc: "Every package comes from a vetted, admin-approved travel agent." },
  { icon: Headphones, title: "24/7 Support", desc: "Real humans available around the clock, in your timezone." },
  { icon: Globe2, title: "Global Coverage", desc: "120+ destinations across six continents, constantly updated." },
];

const STATS = [
  { value: "120+", label: "Destinations" },
  { value: "12K+", label: "Happy Travelers" },
  { value: "350+", label: "Verified Agents" },
  { value: "4.9★", label: "Average Rating" },
];

const REVIEWS = [
  { name: "Ayesha K.", text: "The cost calculator saved me from a budget disaster. Booked Bali in 10 minutes.", city: "Lahore" },
  { name: "Daniel M.", text: "Compared four Dubai packages side by side. The transparency is unmatched.", city: "London" },
  { name: "Sofia R.", text: "My agent confirmed everything within an hour. Smoothest trip ever.", city: "Madrid" },
];

export function PopularDestinations() {
  return (
    <section className="container py-24">
      <Reveal><SectionHead eyebrow="Trending now" title="Popular Destinations" sub="Handpicked places travelers can't stop booking." /></Reveal>
      <motion.div
        variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12"
      >
        {DESTINATIONS.map((d) => (
          <motion.div key={d.name} variants={fadeUp} whileHover={{ y: -8 }} className="group">
            <Card className="overflow-hidden">
              <div className="relative h-56 overflow-hidden">
                <Image src={d.img} alt={d.name} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                <span className="absolute top-3 right-3 glass rounded-full px-3 py-1 text-xs font-semibold flex items-center gap-1">
                  <Star className="h-3 w-3 text-accent" /> {d.rating}
                </span>
              </div>
              <CardContent className="pt-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-lg">{d.name}</h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      <MapPin className="h-3 w-3" /> {d.country}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">from</p>
                    <p className="font-bold text-primary">{formatCurrency(d.budget)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

export function FeaturedPackages() {
  return (
    <section id="packages" className="bg-muted/40 py-24">
      <div className="container">
        <Reveal><SectionHead eyebrow="Best value" title="Featured Travel Packages" sub="Curated bundles with hotels, transport and activities included." /></Reveal>
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {PACKAGES.map((p) => (
            <Reveal key={p.name}>
              <motion.div whileHover={{ y: -6 }}>
                <Card className="overflow-hidden">
                  <div className="relative h-48">
                    <Image src={p.img} alt={p.name} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                    <span className="absolute top-3 left-3 bg-accent text-accent-foreground rounded-full px-3 py-1 text-xs font-bold">{p.type}</span>
                  </div>
                  <CardContent className="pt-5">
                    <h3 className="font-semibold text-lg">{p.name}</h3>
                    <p className="text-sm text-muted-foreground">{p.nights} nights · all-inclusive</p>
                    <div className="flex items-center justify-between mt-4">
                      <p className="text-2xl font-bold text-primary">{formatCurrency(p.price)}</p>
                      <Link href="/register"><Button size="sm">Book now</Button></Link>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyChooseUs() {
  return (
    <section className="container py-24">
      <Reveal><SectionHead eyebrow="Why TravelSync" title="Built for confident travelers" sub="Everything you need to plan and book without second-guessing." /></Reveal>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
        {WHY.map((w) => (
          <Reveal key={w.title}>
            <Card className="h-full">
              <CardContent className="pt-6">
                <span className="grid place-items-center h-12 w-12 rounded-xl bg-primary/10 text-primary mb-4">
                  <w.icon className="h-6 w-6" />
                </span>
                <h3 className="font-semibold mb-1">{w.title}</h3>
                <p className="text-sm text-muted-foreground">{w.desc}</p>
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Stats() {
  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {STATS.map((s) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 120 }}
          >
            <p className="text-4xl md:text-5xl font-bold">{s.value}</p>
            <p className="text-primary-foreground/80 mt-1">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section id="reviews" className="container py-24">
      <Reveal><SectionHead eyebrow="Loved worldwide" title="What travelers say" sub="Real reviews from real trips." /></Reveal>
      <div className="grid md:grid-cols-3 gap-6 mt-12">
        {REVIEWS.map((r) => (
          <Reveal key={r.name}>
            <Card className="h-full">
              <CardContent className="pt-6">
                <Quote className="h-8 w-8 text-primary/30 mb-3" />
                <p className="text-sm leading-relaxed">{r.text}</p>
                <div className="mt-4 flex items-center gap-1 text-accent">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
                <p className="mt-3 font-semibold text-sm">{r.name} · <span className="text-muted-foreground font-normal">{r.city}</span></p>
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Newsletter() {
  return (
    <section className="container py-12">
      <Reveal>
        <div className="glass rounded-3xl p-10 text-center max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold">Get deals before anyone else</h3>
          <p className="text-muted-foreground mt-2">Join our newsletter for exclusive package discounts.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input placeholder="you@email.com" type="email" />
            <Button>Subscribe</Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t mt-12">
      <div className="container py-12 grid md:grid-cols-4 gap-8 text-sm">
        <div>
          <p className="font-bold text-lg mb-3">TravelSync</p>
          <p className="text-muted-foreground">Plan less. Travel more.</p>
        </div>
        {[
          { h: "Explore", items: ["Destinations", "Packages", "Trip Planner"] },
          { h: "Company", items: ["About", "Careers", "Contact"] },
          { h: "Legal", items: ["Privacy", "Terms", "Cookies"] },
        ].map((col) => (
          <div key={col.h}>
            <p className="font-semibold mb-3">{col.h}</p>
            <ul className="space-y-2 text-muted-foreground">
              {col.items.map((i) => <li key={i}><a href="#" className="hover:text-primary">{i}</a></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} TravelSync. All rights reserved.
      </div>
    </footer>
  );
}

function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: string; sub: string }) {
  return (
    <div className="text-center max-w-2xl mx-auto">
      <span className="text-sm font-semibold text-primary uppercase tracking-wider">{eyebrow}</span>
      <h2 className="text-3xl md:text-4xl font-bold mt-2">{title}</h2>
      <p className="text-muted-foreground mt-3">{sub}</p>
    </div>
  );
}
