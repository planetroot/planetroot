import Image from "next/image";

export default function RootLoading() {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#040d1a] text-white">
      <div className="flex flex-col items-center animate-logo-reveal">
        <Image
          src="/images/planet-root-logo-gold.png"
          alt="Planet Root Travels"
          width={220}
          height={56}
          priority
          className="h-11 sm:h-14 w-auto object-contain drop-shadow-[0_0_25px_rgba(212,175,55,0.22)] mb-6"
        />

        <div className="w-28 sm:w-32 h-[1.5px] bg-white/10 rounded-full overflow-hidden">
          <div className="h-full w-1/2 bg-gradient-to-r from-transparent via-amber-200/90 to-transparent animate-loader-sweep" />
        </div>
      </div>
    </div>
  );
}
