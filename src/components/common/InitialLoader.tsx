"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function InitialLoader() {
  const [fading, setFading] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setFading(true);
    }, 900);

    const removeTimer = setTimeout(() => {
      setVisible(false);
    }, 1400);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#1C0408] transition-opacity duration-500 ease-out ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Subtle burgundy-bronze ambient glow */}
      <div
        className="pointer-events-none absolute w-72 h-72 rounded-full blur-[95px]"
        style={{
          background: "radial-gradient(circle, rgba(184, 125, 59, 0.14) 0%, rgba(97, 13, 19, 0.12) 50%, transparent 75%)",
        }}
      />

      <div className="relative flex flex-col items-center animate-logo-reveal">
        <Image
          src="/images/planroot-logo-light.png"
          alt="PlanRoot Travels"
          width={240}
          height={64}
          priority
          className="h-10 sm:h-12 w-auto object-contain mb-7"
        />

        {/* Minimal Precision Rotating Ring */}
        <div className="relative w-7 h-7 sm:w-8 sm:h-8">
          <svg
            viewBox="0 0 36 36"
            className="w-full h-full animate-loader-rotate"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="planroot-spinner-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#E2BC84" stopOpacity="0" />
                <stop offset="50%" stopColor="#B87D3B" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#FFF7ED" stopOpacity="1" />
              </linearGradient>
            </defs>
            <circle
              cx="18"
              cy="18"
              r="15"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="1.5"
            />
            <path
              d="M 18 3 A 15 15 0 0 1 33 18"
              stroke="url(#planroot-spinner-grad)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
