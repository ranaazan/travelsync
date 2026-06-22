"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { calculateTripCost, type HotelTier } from "@/lib/cost-calculator";
import { formatCurrency } from "@/lib/utils";
import type { TravelPackage } from "@/types";

const HOTEL_TIERS: HotelTier[] = ["3-star", "4-star", "5-star"];

export function BookingModal({
  pkg, open, onClose,
}: { pkg: TravelPackage | null; open: boolean; onClose: () => void }) {
  const router = useRouter();
  const { status } = useSession();
  const [travelers, setTravelers] = useState(2);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [hotelTier, setHotelTier] = useState<HotelTier>("4-star");
  const [loading, setLoading] = useState(false);

  const nights = useMemo(() => {
    if (!startDate || !endDate) return pkg?.durationNights ?? 5;
    const d = Math.ceil((new Date(endDate).getTime() - new Date(startDate).getTime()) / 86_400_000);
    return Math.max(1, d);
  }, [startDate, endDate, pkg]);

  const preview = useMemo(() => {
    if (!pkg) return null;
    return calculateTripCost({
      packageType: pkg.type, travelers, nights, hotelTier,
      basePackagePrice: pkg.price, discountPercent: pkg.discountPercent,
    });
  }, [pkg, travelers, nights, hotelTier]);

  async function submit() {
    if (!pkg) return;
    if (status !== "authenticated") {
      toast.error("Please log in to book");
      router.push("/login?callbackUrl=/destinations");
      return;
    }
    if (!startDate || !endDate) return toast.error("Pick your travel dates");
    if (new Date(endDate) <= new Date(startDate)) return toast.error("Check-out must be after check-in");

    setLoading(true);
    const res = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ package: pkg._id, travelers, startDate, endDate, hotelTier, activities: [] }),
    });
    const json = await res.json();
    setLoading(false);
    if (!res.ok) return toast.error(json.message ?? "Booking failed");
    toast.success(`Booked! Reference ${json.data.reference}`);
    onClose();
    router.push("/dashboard/traveler/bookings");
  }

  return (
    <AnimatePresence>
      {open && pkg && (
        <motion.div
          className="fixed inset-0 z-[90] grid place-items-center bg-black/50 backdrop-blur-sm p-4"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="w-full max-w-md rounded-2xl bg-card border shadow-2xl p-6"
            initial={{ scale: 0.92, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.92, y: 20, opacity: 0 }}
            transition={{ type: "spring", stiffness: 240, damping: 22 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">Book: {pkg.name}</h3>
              <button onClick={onClose} className="text-muted-foreground hover:text-foreground"><X /></button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1 block">Travelers: {travelers}</label>
                <input type="range" min={1} max={10} value={travelers}
                  onChange={(e) => setTravelers(Number(e.target.value))} className="w-full accent-primary" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium mb-1 block">Check-in</label>
                  <Input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Check-out</label>
                  <Input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Hotel tier</label>
                <div className="grid grid-cols-3 gap-2">
                  {HOTEL_TIERS.map((h) => (
                    <button key={h} onClick={() => setHotelTier(h)}
                      className={`rounded-lg border px-2 py-2 text-sm transition-all ${
                        hotelTier === h ? "bg-primary text-primary-foreground border-primary" : "hover:bg-muted"
                      }`}>{h}</button>
                  ))}
                </div>
              </div>

              {preview && (
                <div className="rounded-xl bg-muted/50 p-4 space-y-1 text-sm">
                  <Row label="Package" value={preview.packageCost} />
                  <Row label="Hotel" value={preview.hotelCost} />
                  <Row label="Transport" value={preview.transportCost} />
                  {preview.discount > 0 && <Row label="Discount" value={-preview.discount} />}
                  <Row label="Tax" value={preview.tax} />
                  <div className="border-t pt-2 mt-2 flex justify-between font-semibold">
                    <span>Total</span><span className="text-primary">{formatCurrency(preview.total)}</span>
                  </div>
                </div>
              )}

              <Button className="w-full" onClick={submit} disabled={loading}>
                {loading ? "Booking…" : "Confirm booking"}
              </Button>
              <p className="text-xs text-muted-foreground text-center">
                Final price is recalculated and verified on the server.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Row({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span>{formatCurrency(value)}</span>
    </div>
  );
}
