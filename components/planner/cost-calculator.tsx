"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { calculateTripCost, type PackageType, type HotelTier } from "@/lib/cost-calculator";
import { usePlannerStore } from "@/store/usePlannerStore";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import { Reveal } from "@/components/providers/motion";

const PACKAGE_TYPES: PackageType[] = ["economy", "standard", "premium", "luxury"];
const HOTEL_TIERS: HotelTier[] = ["3-star", "4-star", "5-star"];
const COLORS = ["hsl(199 89% 48%)", "hsl(24 95% 53%)", "hsl(160 84% 39%)", "hsl(280 65% 60%)"];

// In a real app `basePackagePrice` comes from the selected Package document.
const DEMO_BASE_PRICE = 500;

export function CostCalculator() {
  const planner = usePlannerStore();

  const nights = useMemo(() => {
    if (!planner.startDate || !planner.endDate) return 5;
    const diff = Math.ceil(
      (new Date(planner.endDate).getTime() - new Date(planner.startDate).getTime()) / 86_400_000
    );
    return Math.max(1, diff);
  }, [planner.startDate, planner.endDate]);

  const cost = useMemo(
    () =>
      calculateTripCost({
        packageType: planner.packageType,
        travelers: planner.travelers,
        nights,
        hotelTier: planner.hotelTier,
        basePackagePrice: DEMO_BASE_PRICE,
        discountPercent: 0,
      }),
    [planner.packageType, planner.travelers, nights, planner.hotelTier]
  );

  const chartData = [
    { name: "Package", value: cost.packageCost },
    { name: "Hotel", value: cost.hotelCost },
    { name: "Transport", value: cost.transportCost },
    { name: "Tax", value: cost.tax },
  ];

  return (
    <section id="planner" className="container py-24">
      <Reveal>
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">Trip Planner</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">Estimate your full trip cost</h2>
          <p className="text-muted-foreground mt-3">
            Adjust the details — the total updates instantly. No surprises at checkout.
          </p>
        </div>
      </Reveal>

      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Controls */}
        <Card>
          <CardContent className="pt-6 space-y-6">
            <Field label="Package Type">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {PACKAGE_TYPES.map((t) => (
                  <button
                    key={t}
                    onClick={() => planner.set({ packageType: t })}
                    className={`rounded-lg border px-3 py-2 text-sm capitalize transition-all ${
                      planner.packageType === t
                        ? "bg-primary text-primary-foreground border-primary"
                        : "hover:bg-muted"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </Field>

            <Field label={`Travelers: ${planner.travelers}`}>
              <input
                type="range" min={1} max={10} value={planner.travelers}
                onChange={(e) => planner.set({ travelers: Number(e.target.value) })}
                className="w-full accent-primary"
              />
            </Field>

            <div className="grid grid-cols-2 gap-4">
              <Field label="Check-in">
                <input
                  type="date" value={planner.startDate}
                  onChange={(e) => planner.set({ startDate: e.target.value })}
                  className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
                />
              </Field>
              <Field label="Check-out">
                <input
                  type="date" value={planner.endDate}
                  onChange={(e) => planner.set({ endDate: e.target.value })}
                  className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
                />
              </Field>
            </div>

            <Field label="Hotel Tier">
              <div className="grid grid-cols-3 gap-2">
                {HOTEL_TIERS.map((h) => (
                  <button
                    key={h}
                    onClick={() => planner.set({ hotelTier: h })}
                    className={`rounded-lg border px-3 py-2 text-sm transition-all ${
                      planner.hotelTier === h
                        ? "bg-accent text-accent-foreground border-accent"
                        : "hover:bg-muted"
                    }`}
                  >
                    {h}
                  </button>
                ))}
              </div>
            </Field>
            <p className="text-xs text-muted-foreground">Duration: {nights} night{nights > 1 ? "s" : ""}</p>
          </CardContent>
        </Card>

        {/* Live breakdown */}
        <Card className="overflow-hidden">
          <CardContent className="pt-6">
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={chartData} dataKey="value" innerRadius={55} outerRadius={85} paddingAngle={3}>
                    {chartData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                  </Pie>
                  <Tooltip formatter={(v: number) => formatCurrency(v)} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-2 mt-4">
              <Line label="Package" value={cost.packageCost} />
              <Line label="Hotel" value={cost.hotelCost} />
              <Line label="Transport" value={cost.transportCost} />
              <Line label="Tax (8%)" value={cost.tax} />
              <div className="border-t pt-3 mt-3 flex items-center justify-between">
                <span className="font-semibold">Total estimated</span>
                <motion.span
                  key={cost.total}
                  initial={{ scale: 1.1, opacity: 0.6 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-2xl font-bold text-primary"
                >
                  {formatCurrency(cost.total)}
                </motion.span>
              </div>
              <p className="text-xs text-muted-foreground text-right">
                {formatCurrency(cost.perPerson)} / person
              </p>
            </div>

            <Button className="w-full mt-5" size="lg">Continue to booking</Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-sm font-medium mb-2 block">{label}</label>
      {children}
    </div>
  );
}

function Line({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{formatCurrency(value)}</span>
    </div>
  );
}
