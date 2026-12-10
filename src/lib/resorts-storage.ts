import fs from "fs";
import path from "path";
import { Resort } from "@/data/resorts";
import defaultResorts from "@/data/resorts.json";

const RESORTS_FILE_PATH = path.join(process.cwd(), "src", "data", "resorts.json");

type GlobalResortsStore = typeof globalThis & {
  __planroot_resorts?: Resort[];
  __planroot_resorts_mtime?: number;
};

const g = globalThis as GlobalResortsStore;

export function getAllResorts(): Resort[] {
  try {
    if (fs.existsSync(RESORTS_FILE_PATH)) {
      const stat = fs.statSync(RESORTS_FILE_PATH);
      if (g.__planroot_resorts && g.__planroot_resorts_mtime === stat.mtimeMs) {
        return g.__planroot_resorts;
      }
      const data = fs.readFileSync(RESORTS_FILE_PATH, "utf-8");
      g.__planroot_resorts = JSON.parse(data) as Resort[];
      g.__planroot_resorts_mtime = stat.mtimeMs;
      return g.__planroot_resorts;
    }
  } catch {
    // Graceful fallback for read-only serverless environments
  }

  if (g.__planroot_resorts) {
    return g.__planroot_resorts;
  }

  g.__planroot_resorts = (defaultResorts as Resort[]).slice();
  return g.__planroot_resorts;
}

export function saveAllResorts(resorts: Resort[]): boolean {
  g.__planroot_resorts = resorts;
  try {
    fs.writeFileSync(RESORTS_FILE_PATH, JSON.stringify(resorts, null, 2), "utf-8");
    g.__planroot_resorts_mtime = fs.statSync(RESORTS_FILE_PATH).mtimeMs;
  } catch {
    // Graceful catch for read-only serverless environments like Vercel
  }
  return true;
}

export function createResort(newResortData: Partial<Resort>): Resort {
  const current = getAllResorts();

  const slug = (newResortData.name || "new-resort")
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");

  const id = `resort-${slug}-${Date.now().toString().slice(-4)}`;

  const created: Resort = {
    id,
    slug,
    name: newResortData.name || "Untitled Luxury Resort",
    tagline: newResortData.tagline || "Verified luxury resort & villa by PlanRoot Travels.",
    destination: newResortData.destination || "Wayanad, Kerala",
    destinationSlug: (newResortData.destination || "wayanad").toLowerCase().split(",")[0].trim().replace(/\s+/g, "-"),
    locationSummary: newResortData.locationSummary || `${newResortData.destination || "Kerala"}, India.`,
    category: (newResortData.category as Resort["category"]) || "Private Pool Villa",
    description: newResortData.description || "A breathtaking resort handpicked by PlanRoot Travels.",
    longDescription: newResortData.longDescription || newResortData.description || "A secluded luxury stay offering privacy, stunning views, and nature escapes.",
    heroImage: newResortData.heroImage || "/images/zeno-village/zeno-infinity-pool-valley.jpg",
    galleryImages: newResortData.galleryImages && newResortData.galleryImages.length > 0
      ? newResortData.galleryImages
      : [newResortData.heroImage || "/images/zeno-village/zeno-infinity-pool-valley.jpg"],
    pricePerNight: newResortData.pricePerNight || "₹ 15,000 / Night",
    priceNote: newResortData.priceNote || "Includes breakfast and nature trails.",
    verifiedAmenities: newResortData.verifiedAmenities && newResortData.verifiedAmenities.length > 0
      ? newResortData.verifiedAmenities
      : ["Private Pool", "Valley View", "Farm-to-Table Dining"],
    curatedHighlights: newResortData.curatedHighlights || [
      "Secluded private pool villa overlooking mist-clad valleys",
      "Organic farm dining and sunset high tea",
    ],
    villas: newResortData.villas || [
      {
        id: `villa-${id}-1`,
        name: "Luxury View Villa",
        size: "850 sq.ft.",
        view: "Panoramic Nature Vista",
        occupancy: "2-3 Guests",
        bedType: "King Bed",
        features: ["Private Plunge Pool", "Sun Deck", "Deep Soaking Tub"],
        priceIndication: newResortData.pricePerNight || "₹ 15,000 / Night",
        image: newResortData.heroImage || "/images/zeno-village/zeno-infinity-pool-valley.jpg",
      },
    ],
    policies: newResortData.policies || {
      checkIn: "2:00 PM",
      checkOut: "11:00 AM",
      cancellation: "Flexible alteration up to 7 days before arrival.",
      childPolicy: "Children welcome. Safe enclosed properties.",
    },
    featured:
      newResortData.featured !== undefined
        ? Boolean(newResortData.featured)
        : newResortData.category !== "Budget Resort" && !newResortData.budgetFriendly,
    budgetFriendly: Boolean(
      newResortData.budgetFriendly ?? newResortData.category === "Budget Resort"
    ),
  };

  // Add new resort to beginning of list
  const updated = [created, ...current];
  saveAllResorts(updated);

  return created;
}

export function updateResort(id: string, updates: Partial<Resort>): Resort | null {
  const current = getAllResorts();
  const index = current.findIndex((r) => r.id === id);
  if (index === -1) return null;

  const existing = current[index];

  const destination = updates.destination || existing.destination;
  const destinationSlug = updates.destination
    ? destination.toLowerCase().split(",")[0].trim().replace(/\s+/g, "-")
    : existing.destinationSlug;

  const updated: Resort = {
    ...existing,
    ...updates,
    id: existing.id,
    slug: updates.slug || existing.slug,
    destination,
    destinationSlug,
    locationSummary: updates.locationSummary || `${destination}, India.`,
  };

  const nextList = [...current];
  nextList[index] = updated;
  saveAllResorts(nextList);
  return updated;
}

export function deleteResortById(id: string): boolean {
  const current = getAllResorts();
  const updated = current.filter((r) => r.id !== id);
  if (updated.length === current.length) return false;
  return saveAllResorts(updated);
}
