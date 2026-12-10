import resortsData from "./resorts.json";

export interface ResortVilla {
  id: string;
  name: string;
  size: string;
  view: string;
  occupancy: string;
  bedType: string;
  features: string[];
  priceIndication?: string;
  image: string;
}

export interface Resort {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  destination: string;
  destinationSlug: string;
  locationSummary: string;
  category:
    | "Heritage Backwater Villa"
    | "Private Pool Villa"
    | "Tea Estate Bungalow"
    | "Rainforest Treehouse"
    | "Beachfront Stay"
    | "Mountain Chalet"
    | "Luxury Resort"
    | "Budget Resort";
  description: string;
  longDescription: string;
  heroImage: string;
  galleryImages: string[];
  pricePerNight?: string;
  priceNote?: string;
  verifiedAmenities: string[];
  curatedHighlights: string[];
  villas: ResortVilla[];
  policies: {
    checkIn: string;
    checkOut: string;
    cancellation: string;
    childPolicy: string;
    additionalNote?: string;
  };
  featured: boolean;
  budgetFriendly?: boolean;
  brochurePdf?: string;
}

export const RESORTS: Resort[] = resortsData as Resort[];
