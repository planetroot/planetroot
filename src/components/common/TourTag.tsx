"use client";

import React from "react";
import { Globe, MapPin, Building2, Heart, Compass } from "lucide-react";

export type TourType =
  | "International"
  | "Domestic"
  | "Kerala"
  | "Resort"
  | "Villa"
  | "Honeymoon"
  | "Custom"
  | string;

interface TourTagProps {
  category: TourType;
  className?: string;
  size?: "sm" | "md";
}

export function TourTag({ category, className = "", size = "sm" }: TourTagProps) {
  const catLower = (category || "").toLowerCase();

  // 1. International Tour
  if (catLower.includes("international")) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full font-semibold uppercase tracking-wider bg-sky-500/15 text-sky-300 border border-sky-400/35 backdrop-blur-md shadow-xs ${
          size === "sm" ? "px-2.5 py-0.5 text-[10px]" : "px-3 py-1 text-xs"
        } ${className}`}
      >
        <Globe className={size === "sm" ? "w-3 h-3 text-sky-300" : "w-3.5 h-3.5 text-sky-300"} />
        <span>International Tour</span>
      </span>
    );
  }

  // 2. Domestic Tour (including Kerala tours)
  if (catLower.includes("domestic") || catLower === "kerala") {
    const isKerala = catLower === "kerala" || catLower.includes("kerala");
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full font-semibold uppercase tracking-wider bg-emerald-500/15 text-emerald-300 border border-emerald-400/35 backdrop-blur-md shadow-xs ${
          size === "sm" ? "px-2.5 py-0.5 text-[10px]" : "px-3 py-1 text-xs"
        } ${className}`}
      >
        <MapPin className={size === "sm" ? "w-3 h-3 text-emerald-300" : "w-3.5 h-3.5 text-emerald-300"} />
        <span>{isKerala ? "Domestic • Kerala" : "Domestic Tour"}</span>
      </span>
    );
  }

  // 3. Resort & Villa
  if (
    catLower.includes("resort") ||
    catLower.includes("villa") ||
    catLower.includes("chalet") ||
    catLower.includes("stay") ||
    catLower.includes("bungalow")
  ) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full font-semibold uppercase tracking-wider bg-amber-500/15 text-amber-300 border border-amber-400/35 backdrop-blur-md shadow-xs ${
          size === "sm" ? "px-2.5 py-0.5 text-[10px]" : "px-3 py-1 text-xs"
        } ${className}`}
      >
        <Building2 className={size === "sm" ? "w-3 h-3 text-amber-300" : "w-3.5 h-3.5 text-amber-300"} />
        <span>Resort &amp; Villa</span>
      </span>
    );
  }

  // 4. Honeymoon Special
  if (catLower.includes("honeymoon")) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full font-semibold uppercase tracking-wider bg-rose-500/15 text-rose-300 border border-rose-400/35 backdrop-blur-md shadow-xs ${
          size === "sm" ? "px-2.5 py-0.5 text-[10px]" : "px-3 py-1 text-xs"
        } ${className}`}
      >
        <Heart className={size === "sm" ? "w-3 h-3 text-rose-300" : "w-3.5 h-3.5 text-rose-300"} />
        <span>Honeymoon Special</span>
      </span>
    );
  }

  // 5. Custom / Default
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-semibold uppercase tracking-wider bg-indigo-500/15 text-indigo-300 border border-indigo-400/35 backdrop-blur-md shadow-xs ${
        size === "sm" ? "px-2.5 py-0.5 text-[10px]" : "px-3 py-1 text-xs"
      } ${className}`}
    >
      <Compass className={size === "sm" ? "w-3 h-3 text-indigo-300" : "w-3.5 h-3.5 text-indigo-300"} />
      <span>{category}</span>
    </span>
  );
}

export default TourTag;
