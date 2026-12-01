import destinationsData from "./destinations.json";

export interface Destination {
  id: string;
  slug: string;
  name: string;
  country?: string;
  categoryLabel?: string;
  featured?: boolean;
  tagline: string;
  shortDescription: string;
  editorialQuote: string;
  longDescription: string;
  heroImage: string;
  secondaryImage: string;
  gallery: string[];
  ctaText: string;
  ctaLink: string;
  advisoryNote?: string;
  highlights: string[];
  bestTimeToVisit: string;
  weatherOverview: string;
  recommendedDuration: string;
  idealFor: string[];
}

export const DESTINATIONS: Destination[] = destinationsData as Destination[];
