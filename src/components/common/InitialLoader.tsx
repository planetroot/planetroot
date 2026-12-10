"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function InitialLoader() {
  const [phase, setPhase] = useState<"showing" | "fading" | "hidden">("showing");

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setPhase("fading");
    }, 650);

    const removeTimer = setTimeout(() => {
      setPhase("hidden");
    }, 1050);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (phase === "hidden") return null;

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#110D0E] flex flex-col items-center justify-center transition-opacity duration-400 ease-out pointer-events-none select-none ${
        phase === "fading" ? "opacity-0" : "opacity-100"
      }`}
      aria-hidden="true"
    >
      <div className="relative flex flex-col items-center justify-center">
        {/* Crisp Logo Reveal */}
        <div className="animate-logo-reveal flex flex-col items-center">
          <Image
            src="/images/planroot-logo-light.png"
            alt="PlanRoot Travels"
            width={220}
            height={54}
            priority
            className="h-11 sm:h-14 w-auto object-contain mb-5"
          />

          {/* Minimal Rotating Loader */}
          <svg
            className="w-6 h-6 animate-loader-rotate text-[#E2BC84]"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="12"
              cy="12"
              r="9.5"
              stroke="currentColor"
              strokeOpacity="0.16"
              strokeWidth="1.6"
            />
            <path
              d="M12 2.5C17.2467 2.5 21.5 6.75329 21.5 12"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
