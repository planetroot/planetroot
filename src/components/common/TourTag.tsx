"use client";

import React from "react";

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
        className={`inline-flex items-center rounded-full font-medium uppercase tracking-wider bg-sky-500/20 text-sky-200 border border-sky-400/30 backdrop-blur-md ${
          size === "sm" ? "px-2 py-0.5 text-[9px]" : "px-2.5 py-0.5 text-[10px]"
        } ${className}`}
      >
        <span>International</span>
      </span>
    );
  }

  // 2. Domestic Tour (including Kerala tours)
  if (catLower.includes("domestic") || catLower === "kerala") {
    const isKerala = catLower === "kerala" || catLower.includes("kerala");
    return (
      <span
        className={`inline-flex items-center rounded-full font-medium uppercase tracking-wider bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 backdrop-blur-md ${
          size === "sm" ? "px-2 py-0.5 text-[9px]" : "px-2.5 py-0.5 text-[10px]"
        } ${className}`}
      >
        <span>{isKerala ? "Kerala" : "Domestic"}</span>
      </span>
    );
  }

  // 3. Budget Resort
  if (catLower.includes("budget")) {
    return (
      <span
        className={`inline-flex items-center rounded-full font-medium uppercase tracking-wider bg-emerald-950/75 text-emerald-100 border border-emerald-400/35 backdrop-blur-md ${
          size === "sm" ? "px-2 py-0.5 text-[9px]" : "px-2.5 py-0.5 text-[10px]"
        } ${className}`}
      >
        <span>Budget Resort</span>
      </span>
    );
  }

  // 4. Resort & Villa
  if (
    catLower.includes("resort") ||
    catLower.includes("villa") ||
    catLower.includes("chalet") ||
    catLower.includes("stay") ||
    catLower.includes("bungalow")
  ) {
    return (
      <span
        className={`inline-flex items-center rounded-full font-medium uppercase tracking-wider bg-amber-500/20 text-amber-200 border border-amber-400/30 backdrop-blur-md ${
          size === "sm" ? "px-2 py-0.5 text-[9px]" : "px-2.5 py-0.5 text-[10px]"
        } ${className}`}
      >
        <span>Resort &amp; Villa</span>
      </span>
    );
  }

  // 4. Honeymoon Special
  if (catLower.includes("honeymoon")) {
    return (
      <span
        className={`inline-flex items-center rounded-full font-medium uppercase tracking-wider bg-rose-500/20 text-rose-200 border border-rose-400/30 backdrop-blur-md ${
          size === "sm" ? "px-2 py-0.5 text-[9px]" : "px-2.5 py-0.5 text-[10px]"
        } ${className}`}
      >
        <span>Honeymoon</span>
      </span>
    );
  }

  // 5. Custom / Default
  return (
    <span
      className={`inline-flex items-center rounded-full font-medium uppercase tracking-wider bg-white/15 text-stone-200 border border-white/20 backdrop-blur-md ${
        size === "sm" ? "px-2 py-0.5 text-[9px]" : "px-2.5 py-0.5 text-[10px]"
      } ${className}`}
    >
      <span>{category}</span>
    </span>
  );
}

export default TourTag;
