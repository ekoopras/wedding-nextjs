"use client";

import defaultOpeningData from "@/data/sections/opening.json";
import { SectionMotion } from "@/components/motion/SectionMotion";

export type OpeningData = typeof defaultOpeningData;

interface OpeningSectionProps {
  data?: OpeningData;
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

export function OpeningSection({
  data = defaultOpeningData,
}: OpeningSectionProps) {
  const { sectionId, animationPreset, layout, typography, media, content } =
    data;

  const { firstPerson, secondPerson, separator } = content.couple;

  return (
    <section
      id={sectionId}
      style={{ maxWidth: layout.maxWidth }}
      className="relative mx-auto flex min-h-[100svh] w-full flex-col items-center justify-start overflow-hidden bg-stone-950 px-6 pb-24 pt-24 text-center text-stone-100"
    >
      {/* Layer 0: Gambar sampul latar */}
      <img
        src={media.coverImage.src}
        alt={media.coverImage.alt}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full transform-gpu object-cover object-center"
      />

      {/* Layer 10: Overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-10 bg-stone-950"
        style={{ opacity: layout.overlayOpacity }}
      />

      {/* Layer 20: Kicker + Foto */}
      <div className="relative z-20 flex flex-col items-center gap-6">
        <SectionMotion
          presetKey={animationPreset}
          inView
          delay={0.5}
          className="flex flex-col items-center"
        >
          <p
            className="text-[12px] font-bold uppercase tracking-[0.1em] text-gray-900"
            style={{ fontFamily: getFontFamily(typography.kickerFont) }}
          >
            {content.kicker}
          </p>
        </SectionMotion>

        <SectionMotion
          presetKey={animationPreset}
          delay={0.9}
          className="flex w-full max-w-[260px] flex-col items-center"
        >
          <div className="mx-auto h-[17rem] w-[10rem] overflow-hidden rounded-full border-3 border-white bg-stone-900 shadow-2xl">
            <img
              src={media.coupleImage.src}
              alt={media.coupleImage.alt}
              className="h-full w-full object-cover object-center"
            />
          </div>
        </SectionMotion>
      </div>

      {/* Layer 20: Nama & tanggal */}
      <SectionMotion
        presetKey={animationPreset}
        delay={1.3}
        className="relative z-20 mt-14 flex flex-col items-center gap-4"
      >
        <h2
          className="text-[2.5rem] font-bold leading-tight tracking-wide text-stone-800"
          style={{ fontFamily: getFontFamily(typography.coupleNameFont) }}
        >
          <span>{firstPerson}</span>
          <span className="mx-2 text-2xl italic">{separator}</span>
          <span>{secondPerson}</span>
        </h2>

        <time
          dateTime={content.eventDate.iso}
          className="text-[18px] font-bold uppercase tracking-[0.1em] text-stone-800"
          style={{ fontFamily: getFontFamily(typography.dateFont) }}
        >
          {content.eventDate.display}
        </time>
      </SectionMotion>

      {/* Layer 20: Indikator scroll */}
      <SectionMotion
        presetKey={animationPreset}
        delay={1.7}
        className="relative z-20 mt-auto flex flex-col items-center"
      >
        <div className="flex h-12 w-6 items-center justify-center rounded-full border border-stone-900">
          <span className="h-1 w-1 animate-bounce rounded-full bg-stone-900" />
        </div>
      </SectionMotion>
    </section>
  );
}
