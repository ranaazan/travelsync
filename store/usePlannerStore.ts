import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { PackageType, HotelTier } from "@/types";

interface PlannerState {
  destinationId: string | null;
  packageType: PackageType;
  travelers: number;
  startDate: string;
  endDate: string;
  hotelTier: HotelTier;
  activities: string[];
  set: (patch: Partial<PlannerState>) => void;
  reset: () => void;
}

const initial = {
  destinationId: null,
  packageType: "standard" as PackageType,
  travelers: 2,
  startDate: "",
  endDate: "",
  hotelTier: "4-star" as HotelTier,
  activities: [] as string[],
};

export const usePlannerStore = create<PlannerState>()(
  persist(
    (set) => ({
      ...initial,
      set: (patch) => set(patch),
      reset: () => set(initial),
    }),
    { name: "travelsync-planner" }
  )
);
