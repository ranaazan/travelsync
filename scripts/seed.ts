/**
 * Seed script — run with `npm run seed` (requires MONGODB_URI in .env).
 */
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
import bcrypt from "bcryptjs";
import { connectDB } from "../lib/db";
import { User, Destination, Package } from "../models";
import { slugify } from "../lib/utils";

async function seed() {
  await connectDB();
  console.log("Connected. Seeding…");

  await Promise.all([User.deleteMany({}), Destination.deleteMany({}), Package.deleteMany({})]);

  const pass = await bcrypt.hash("Password123", 12);
  const admin = await User.create({
    fullName: "Site Admin", email: "admin@travelsync.app", phone: "+10000000000",
    password: pass, country: "USA", city: "NYC", role: "admin", emailVerified: true, approved: true,
  });
  const agent = await User.create({
    fullName: "Demo Agent", email: "agent@travelsync.app", phone: "+10000000001",
    password: pass, country: "UAE", city: "Dubai", role: "agent", emailVerified: true, approved: true,
  });

  const [dubai, paris, london, istanbul, bali, malaysia, switzerland, turkey] = await Promise.all([
  Destination.create({
    name: "Dubai", slug: slugify("Dubai-UAE"), country: "UAE", city: "Dubai",
    description: "A futuristic metropolis rising from the desert, Dubai dazzles with record-breaking skyscrapers, luxury shopping, and thrilling desert safaris.",
    images: ["https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800"],
    attractions: ["Burj Khalifa", "Desert Safari", "Palm Jumeirah", "Dubai Mall", "Dubai Frame"],
    estimatedBudget: 1800, bestSeason: "Nov-Mar", rating: 4.9, status: "active", createdBy: admin._id,
  }),
  Destination.create({
    name: "Paris", slug: slugify("Paris-France"), country: "France", city: "Paris",
    description: "The City of Light enchants visitors with its iconic Eiffel Tower, world-class cuisine, grand museums and romantic boulevards.",
    images: ["https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800"],
    attractions: ["Eiffel Tower", "Louvre Museum", "Notre Dame", "Champs-Élysées", "Versailles"],
    estimatedBudget: 2200, bestSeason: "Apr-Jun", rating: 4.8, status: "active", createdBy: admin._id,
  }),
  Destination.create({
    name: "London", slug: slugify("London-UK"), country: "UK", city: "London",
    description: "A vibrant global capital blending centuries of history with cutting-edge culture, theatre, and multicultural food scenes.",
    images: ["https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800"],
    attractions: ["Big Ben", "Tower of London", "Buckingham Palace", "British Museum", "Hyde Park"],
    estimatedBudget: 2400, bestSeason: "May-Sep", rating: 4.6, status: "active", createdBy: admin._id,
  }),
  Destination.create({
    name: "Istanbul", slug: slugify("Istanbul-Turkey"), country: "Turkey", city: "Istanbul",
    description: "Where East meets West — Istanbul captivates with its stunning mosques, bustling bazaars, and rich Ottoman heritage spanning two continents.",
    images: ["https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800"],
    attractions: ["Hagia Sophia", "Grand Bazaar", "Topkapi Palace", "Bosphorus Cruise", "Blue Mosque"],
    estimatedBudget: 1300, bestSeason: "Mar-May", rating: 4.7, status: "active", createdBy: admin._id,
  }),
  Destination.create({
    name: "Bali", slug: slugify("Bali-Indonesia"), country: "Indonesia", city: "Bali",
    description: "The Island of Gods offers lush rice terraces, ancient Hindu temples, world-class surf breaks, and a deeply spiritual culture.",
    images: ["https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800"],
    attractions: ["Ubud Rice Terraces", "Tanah Lot Temple", "Seminyak Beach", "Mount Batur", "Uluwatu"],
    estimatedBudget: 1400, bestSeason: "Apr-Oct", rating: 4.9, status: "active", createdBy: admin._id,
  }),
  Destination.create({
    name: "Malaysia", slug: slugify("Malaysia-KL"), country: "Malaysia", city: "Kuala Lumpur",
    description: "A melting pot of Malay, Chinese and Indian cultures, Malaysia offers futuristic towers, ancient rainforests and incredible street food.",
    images: ["https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=800"],
    attractions: ["Petronas Towers", "Batu Caves", "Langkawi Island", "Penang Food Trail", "Cameron Highlands"],
    estimatedBudget: 1100, bestSeason: "May-Jul", rating: 4.5, status: "active", createdBy: admin._id,
  }),
  Destination.create({
    name: "Switzerland", slug: slugify("Switzerland-Zurich"), country: "Switzerland", city: "Zurich",
    description: "Breathtaking Alpine scenery, pristine lakes, charming villages and world-famous chocolate and watches make Switzerland unmissable.",
    images: ["https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=800"],
    attractions: ["Matterhorn", "Lake Geneva", "Jungfraujoch", "Lucerne", "Interlaken"],
    estimatedBudget: 3100, bestSeason: "Jun-Sep", rating: 5.0, status: "active", createdBy: admin._id,
  }),
  Destination.create({
    name: "Turkey", slug: slugify("Turkey-Cappadocia"), country: "Turkey", city: "Cappadocia",
    description: "Famous for its fairy-tale landscape of hot air balloons over surreal rock formations, underground cities and cave hotels.",
    images: ["https://images.unsplash.com/photo-1641128324972-af3212f0f6bd?w=800"],
    attractions: ["Hot Air Balloon Ride", "Göreme Open Air Museum", "Underground Cities", "Pamukkale", "Ephesus"],
    estimatedBudget: 1200, bestSeason: "Apr-Jun", rating: 4.8, status: "active", createdBy: admin._id,
  }),
]);

  await Package.create({
    name: "Dubai Luxury Tour", destination: dubai._id, type: "luxury", durationNights: 5,
    hotel: "5-star Marina resort", meals: "Breakfast + Dinner", transport: "Private transfers",
    activities: ["Desert safari", "Dhow cruise"], price: 2099, discountPercent: 10,
    images: ["https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800"],
    rating: 4.8, agent: agent._id, status: "active",
  });

  console.log("Seed complete. Login: admin@travelsync.app / Password123");
  process.exit(0);
}

seed().catch((e) => { console.error(e); process.exit(1); });
