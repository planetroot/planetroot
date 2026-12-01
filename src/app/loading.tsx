import Image from "next/image";

export default function RootLoading() {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#040d1a] text-white">
      <div
        className="pointer-events-none absolute w-64 h-64 rounded-full blur-[90px]"
        style={{
          background: "radial-gradient(circle, rgba(212, 175, 55, 0.08) 0%, transparent 70%)",
        }}
      />

      <div className="relative flex flex-col items-center animate-logo-reveal">
        <Image
          src="/images/planet-root-logo-gold.png"
          alt="Planet Root Travels"
          width={220}
          height={56}
          priority
          className="h-9 sm:h-11 w-auto object-contain mb-7"
        />

        <div className="relative w-7 h-7 sm:w-8 sm:h-8">
          <svg
            viewBox="0 0 36 36"
            className="w-full h-full animate-loader-rotate"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="planetroot-route-spinner-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#fde68a" stopOpacity="0" />
                <stop offset="50%" stopColor="#e7c675" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#fef3c7" stopOpacity="1" />
              </linearGradient>
            </defs>
            <circle
              cx="18"
              cy="18"
              r="15"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1.5"
            />
            <path
              d="M 18 3 A 15 15 0 0 1 33 18"
              stroke="url(#planetroot-route-spinner-grad)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
