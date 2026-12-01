import fs from "fs";
import path from "path";
import { Destination } from "@/data/destinations";
import defaultDestinations from "@/data/destinations.json";

const DESTINATIONS_FILE_PATH = path.join(process.cwd(), "src", "data", "destinations.json");

type GlobalStore = typeof globalThis & {
  __planetroot_destinations?: Destination[];
  __planetroot_destinations_mtime?: number;
};

const g = globalThis as GlobalStore;

export function getAllDestinations(): Destination[] {
  try {
    if (fs.existsSync(DESTINATIONS_FILE_PATH)) {
      const stat = fs.statSync(DESTINATIONS_FILE_PATH);
      if (g.__planetroot_destinations && g.__planetroot_destinations_mtime === stat.mtimeMs) {
        return g.__planetroot_destinations;
      }
      const data = fs.readFileSync(DESTINATIONS_FILE_PATH, "utf-8");
      g.__planetroot_destinations = JSON.parse(data) as Destination[];
      g.__planetroot_destinations_mtime = stat.mtimeMs;
      return g.__planetroot_destinations;
    }
  } catch {
    // Graceful fallback
  }

  if (g.__planetroot_destinations) {
    return g.__planetroot_destinations;
  }

  g.__planetroot_destinations = (defaultDestinations as Destination[]).slice();
  return g.__planetroot_destinations;
}

export function saveAllDestinations(destinations: Destination[]): boolean {
  g.__planetroot_destinations = destinations;
  try {
    fs.writeFileSync(DESTINATIONS_FILE_PATH, JSON.stringify(destinations, null, 2), "utf-8");
    g.__planetroot_destinations_mtime = fs.statSync(DESTINATIONS_FILE_PATH).mtimeMs;
  } catch {
    // Graceful catch on read-only serverless environments
  }
  return true;
}

export function getDestinationBySlug(slug: string): Destination | undefined {
  return getAllDestinations().find((d) => d.slug === slug);
}

export function getDestinationById(id: string): Destination | undefined {
  return getAllDestinations().find((d) => d.id === id);
}

function toSlug(raw: string): string {
  return (
    raw
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "") || "destination"
  );
}

export function createDestination(data: Partial<Destination>): Destination {
  const current = getAllDestinations();
  const baseSlug = toSlug(data.slug || data.name || "new-destination");
  const slug = current.some((d) => d.slug === baseSlug)
    ? `${baseSlug}-${Date.now().toString().slice(-4)}`
    : baseSlug;

  const id = data.id || `dest-${slug}-${Date.now().toString().slice(-4)}`;
  const hero =
    data.heroImage ||
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=85";

  const created: Destination = {
    id,
    slug,
    name: data.name || "Untitled Destination",
    country: data.country || "India",
    categoryLabel: data.categoryLabel || "Domestic • Resorts",
    featured: Boolean(data.featured ?? true),
    tagline: data.tagline || `Handpicked escapes & luxury stays in ${data.name || "paradise"}.`,
    shortDescription:
      data.shortDescription ||
      `Explore curated resorts, scenic retreats, and tailored itineraries in ${data.name || "this destination"}.`,
    editorialQuote:
      data.editorialQuote ||
      `“Discover tranquil landscapes, curated hospitality, and unforgettable moments.”`,
    longDescription:
      data.longDescription ||
      data.shortDescription ||
      `Experience bespoke resort stays and thoughtfully guided explorations in ${data.name || "this destination"} with Planet Root Travels.`,
    heroImage: hero,
    secondaryImage: data.secondaryImage || hero,
    gallery: data.gallery && data.gallery.length > 0 ? data.gallery : [hero],
    ctaText: data.ctaText || `Explore ${data.name || "Destination"} Stays`,
    ctaLink: `/destinations/${slug}`,
    advisoryNote: data.advisoryNote || undefined,
    highlights:
      data.highlights && data.highlights.length > 0
        ? data.highlights
        : [
            "Curated private luxury stays and boutique retreats",
            "Seamless airport transfers and local sightseeing",
          ],
    bestTimeToVisit: data.bestTimeToVisit || "October to May",
    weatherOverview: data.weatherOverview || "Pleasant seasonal climate ideal for sightseeing and relaxation.",
    recommendedDuration: data.recommendedDuration || "3 to 4 Days",
    idealFor:
      data.idealFor && data.idealFor.length > 0
        ? data.idealFor
        : ["Couples", "Families", "Luxury Travelers"],
  };

  saveAllDestinations([created, ...current]);
  return created;
}

export function updateDestination(id: string, updates: Partial<Destination>): Destination | null {
  const current = getAllDestinations();
  const index = current.findIndex((d) => d.id === id);
  if (index === -1) return null;

  const existing = current[index];
  const nextSlug = updates.slug ? toSlug(updates.slug) : existing.slug;

  const updated: Destination = {
    ...existing,
    ...updates,
    id: existing.id,
    slug: nextSlug,
    ctaLink: `/destinations/${nextSlug}`,
  };

  const nextList = [...current];
  nextList[index] = updated;
  saveAllDestinations(nextList);
  return updated;
}

export function deleteDestinationById(id: string): boolean {
  const current = getAllDestinations();
  const nextList = current.filter((d) => d.id !== id);
  if (nextList.length === current.length) return false;
  saveAllDestinations(nextList);
  return true;
}
