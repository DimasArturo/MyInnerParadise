// components/HeroVideo.tsx
import heroVideo from '@/assets/video_caribe.mp4';

export default function HeroVideo({ children }: { children: React.ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-[#FDFDFC] dark:bg-[#0a0a0a]">
      <div aria-hidden className="absolute inset-0 -z-10">
        <video
          src={heroVideo}
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="absolute inset-0 bg-black/50 dark:bg-black/60" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/60 to-transparent dark:from-black/60" />
      </div>

      <div className="mx-auto max-w-6xl px-6 py-12 md:py-16 min-h-[420px] md:min-h-[520px] flex flex-col justify-center">
        {children}
      </div>
    </section>
  );
}
