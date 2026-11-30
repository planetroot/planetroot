import Image from "next/image";

export default function RootLoading() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#040d1a] text-white">
      <div className="relative flex flex-col items-center animate-pulse">
        <Image
          src="/images/planet-root-logo-gold.png"
          alt="Planet Root Travels"
          width={220}
          height={50}
          priority
          className="h-10 sm:h-12 w-auto object-contain drop-shadow-md mb-4"
        />
        <div className="flex items-center gap-2 mt-2">
          <div className="w-1.5 h-1.5 rounded-full bg-white/40 animate-ping" />
          <span className="text-[11px] uppercase tracking-[0.25em] text-stone-400 font-medium">
            Beyond borders
          </span>
        </div>
      </div>
    </div>
  );
}
