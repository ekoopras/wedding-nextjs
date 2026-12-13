// src/components/sections/AcaraSection.tsx
"use client";

import defaultAcaraData from "@/data/sections/acara.json";
import { SectionMotion } from "@/components/motion/SectionMotion";

export type AcaraData = typeof defaultAcaraData;

interface AcaraSectionProps {
  data?: AcaraData;
}

type FontKey = "cormorant-garamond" | "cormorant-upright" | "times-new-roman";

function getFontFamily(fontKey: string): string {
  const registry: Record<FontKey, string> = {
    "cormorant-garamond": '"Cormorant Garamond", Georgia, serif',
    "cormorant-upright": '"Cormorant Upright", Georgia, serif',
    "times-new-roman": '"Times New Roman", Times, serif',
  };

  return registry[fontKey as FontKey] ?? registry["cormorant-garamond"];
}

interface EventItem {
  id: string;
  title: string;
  date: string;
  time: string;
  venueName: string;
  address: string;
  mapUrl?: string;
  mapLabel?: string;
}

function PinIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
    </svg>
  );
}

export function AcaraSection({ data = defaultAcaraData }: AcaraSectionProps) {
  const { sectionId, animationPreset, layout, typography, media, content } =
    data;

  const events = content.events as EventItem[];

  // Gambar angsa untuk dasar kartu (fallback ke background jika belum ada)
  const cardImage =
    (media as { cardImage?: { src: string; alt: string } }).cardImage ??
    media.backgroundImage;

  return (
    <section
      id={sectionId}
      style={{ maxWidth: layout.maxWidth }}
      className="relative mx-auto w-full overflow-hidden bg-stone-950 px-5 py-14 text-center text-stone-900"
    >
      {/* Layer 0: Gambar latar statis (tanpa overlay) */}
      <img
        src={media.backgroundImage.src}
        alt={media.backgroundImage.alt}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full transform-gpu object-cover object-center"
      />

      {/* Layer 20: Daftar sesi acara */}
      <div className="relative z-20 mx-auto flex w-full flex-col gap-8">
        {events.map((event, index) => (
          <SectionMotion
            key={event.id}
            presetKey={animationPreset}
            inView
            delay={0.1 + index * 0.12}
            className="w-full"
          >
            <article className="relative overflow-hidden rounded-3xl bg-stone-100 shadow-xl">
              {/* Gambar angsa di dasar kartu */}
              <img
                src={cardImage.src}
                alt={cardImage.alt}
                className="pointer-events-none absolute inset-0 h-full w-full transform-gpu object-cover object-bottom opacity-70"
              />

              {/* Pudar putih dari atas agar teks terbaca */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-stone-100 via-stone-100/85 to-transparent" />

              {/* Isi kartu */}
              <div className="relative flex flex-col items-center px-6 pb-9 pt-9">
                <h3
                  className="text-[2rem] font-semibold tracking-wide text-stone-900"
                  style={{ fontFamily: getFontFamily(typography.titleFont) }}
                >
                  {event.title}
                </h3>

                <div className="mt-5 h-px w-36 bg-stone-900" />

                <div
                  className="mt-5 flex flex-col items-center gap-3 text-stone-900"
                  style={{ fontFamily: getFontFamily(typography.detailFont) }}
                >
                  <p className="text-[1.1rem] font-normal uppercase">
                    {event.date}
                  </p>
                  <p className="text-base">Pukul : {event.time}</p>
                </div>

                {/* Garis + ikon pin */}
                <div className="my-5 flex w-full items-center justify-center gap-3 text-stone-900">
                  <div className="h-px w-24 bg-stone-900" />
                  <PinIcon className="h-5 w-5 shrink-0" />
                  <div className="h-px w-24 bg-stone-900" />
                </div>

                <div
                  className="flex flex-col items-center text-stone-900"
                  style={{ fontFamily: getFontFamily(typography.detailFont) }}
                >
                  <p className="text-base">
                    Tempat :{" "}
                    <span className="font-bold uppercase">
                      {event.venueName}
                    </span>
                  </p>
                  <p className="mt-1 max-w-[16rem] text-base leading-relaxed">
                    {event.address}
                  </p>
                </div>

                {event.mapUrl && (
                  <a
                    href={event.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ fontFamily: getFontFamily(typography.detailFont) }}
                    className="mt-10 inline-flex items-center justify-center gap-2 rounded-full bg-stone-900 px-4 py-1 text-base text-white transition active:scale-95"
                  >
                    <PinIcon className="h-4 w-4" />
                    {event.mapLabel || "Lihat Lokasi"}
                  </a>
                )}
              </div>
            </article>
          </SectionMotion>
        ))}
      </div>
    </section>
  );
}
