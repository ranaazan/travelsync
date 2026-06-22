/**
 * Trip Planner cost engine — pure, deterministic, fully unit-testable.
 * No side effects, so it runs identically on client (live preview) and server
 * (authoritative price written to the Booking document).
 */

export type PackageType = "economy" | "standard" | "premium" | "luxury";
export type HotelTier = "3-star" | "4-star" | "5-star";

export interface CostInput {
  packageType: PackageType;
  travelers: number;
  nights: number;
  hotelTier: HotelTier;
  /** Base per-person package price set by the agent on the Package document. */
  basePackagePrice: number;
  /** Activity unit prices the user selected. */
  activityPrices?: number[];
  /** Percentage discount on the package (0–100). */
  discountPercent?: number;
}

export interface CostBreakdown {
  packageCost: number;
  hotelCost: number;
  transportCost: number;
  activitiesCost: number;
  discount: number;
  subtotal: number;
  tax: number;
  total: number;
  perPerson: number;
}

const PACKAGE_MULTIPLIER: Record<PackageType, number> = {
  economy: 1,
  standard: 1.4,
  premium: 1.9,
  luxury: 2.8,
};

const HOTEL_NIGHTLY_RATE: Record<HotelTier, number> = {
  "3-star": 60,
  "4-star": 120,
  "5-star": 240,
};

const TRANSPORT_PER_PERSON = 90; // flights/transfers baseline per traveler
const TAX_RATE = 0.08; // 8% service + tax

export function calculateTripCost(input: CostInput): CostBreakdown {
  const {
    packageType,
    travelers,
    nights,
    hotelTier,
    basePackagePrice,
    activityPrices = [],
    discountPercent = 0,
  } = input;

  const safeTravelers = Math.max(1, travelers);
  const safeNights = Math.max(1, nights);

  const packageCost =
    basePackagePrice * PACKAGE_MULTIPLIER[packageType] * safeTravelers;

  const hotelCost = HOTEL_NIGHTLY_RATE[hotelTier] * safeNights * safeTravelers;

  const transportCost = TRANSPORT_PER_PERSON * safeTravelers;

  const activitiesCost =
    activityPrices.reduce((sum, p) => sum + p, 0) * safeTravelers;

  const gross = packageCost + hotelCost + transportCost + activitiesCost;
  const discount = (gross * Math.min(100, Math.max(0, discountPercent))) / 100;
  const subtotal = gross - discount;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  return {
    packageCost: round(packageCost),
    hotelCost: round(hotelCost),
    transportCost: round(transportCost),
    activitiesCost: round(activitiesCost),
    discount: round(discount),
    subtotal: round(subtotal),
    tax: round(tax),
    total: round(total),
    perPerson: round(total / safeTravelers),
  };
}

function round(n: number) {
  return Math.round(n * 100) / 100;
}
