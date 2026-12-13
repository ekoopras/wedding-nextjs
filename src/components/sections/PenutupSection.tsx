// src/components/sections/PenutupSection.tsx
"use client";

import defaultPenutupData from "@/data/sections/penutup.json";
import { SectionMotion } from "@/components/motion/SectionMotion";

export type PenutupData = typeof defaultPenutupData;

interface PenutupSectionProps {
  data?: PenutupData;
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

export function PenutupSection({
  data = defaultPenutupData,
}: PenutupSectionProps) {
  const { sectionId, animationPreset, layout, typography, media, content } =
    data;

  return (
    <section
      id={sectionId}
      style={{ maxWidth: layout.maxWidth }}
      className="relative mx-auto flex min-h-[100svh] w-full flex-col items-center justify-start overflow-hidden bg-stone-100 px-5 pb-40 pt-[20svh] text-center text-stone-900"
    >
      {/* Layer 0: Gambar latar statis (tanpa overlay) */}
      <img
        src={media.backgroundImage.src}
        alt={media.backgroundImage.alt}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full transform-gpu object-cover object-bottom"
      />

      {/* Layer 20: Foto kapsul */}
      <SectionMotion
        presetKey={animationPreset}
        inView
        delay={0.05}
        className="relative z-20 flex w-full flex-col items-center"
      >
        <div className="h-[22rem] w-[13.5rem] overflow-hidden rounded-full border-[3px] border-white bg-stone-200 shadow-lg">
          <img
            src={media.foto.src}
            alt={media.foto.alt}
            className="h-full w-full object-cover object-center"
          />
        </div>
      </SectionMotion>

      {/* Layer 20: Deskripsi, salam penutup & nama mempelai */}
      <SectionMotion
        presetKey={animationPreset}
        inView
        delay={0.2}
        className="relative z-20 mt-10 flex w-full max-w-[22rem] flex-col items-center"
      >
        <p
          className="text-[0.95rem] leading-snug text-stone-900"
          style={{ fontFamily: getFontFamily(typography.detailFont) }}
        >
          {content.diskripsi}
        </p>

        <p
          className="mt-8 text-[0.95rem] text-stone-900"
          style={{ fontFamily: getFontFamily(typography.detailFont) }}
        >
          Kami yang berbahagia,
        </p>

        <h2
          className="mt-5 text-[2.6rem] font-normal leading-tight tracking-wide text-stone-900"
          style={{ fontFamily: getFontFamily(typography.nameFont) }}
        >
          <span>{content.namaMempelai.firstName}</span>
          <span className="mx-2 text-3xl">
            {content.namaMempelai.separator}
          </span>
          <span>{content.namaMempelai.secondName}</span>
        </h2>
      </SectionMotion>
    </section>
  );
}
