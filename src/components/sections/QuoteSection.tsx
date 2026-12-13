"use client";

import defaultQuoteData from "@/data/sections/quote.json";
import { SectionMotion } from "@/components/motion/SectionMotion";

export type QuoteData = typeof defaultQuoteData;

interface QuoteSectionProps {
  data?: QuoteData;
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

export function QuoteSection({ data = defaultQuoteData }: QuoteSectionProps) {
  const { sectionId, animationPreset, layout, typography, media, content } =
    data;

  return (
    <section
      id={sectionId}
      style={{ maxWidth: layout.maxWidth }}
      className="relative mx-auto flex min-h-[50svh] w-full flex-col items-center justify-center gap-10 overflow-hidden bg-stone-950 px-6 py-10 text-center text-stone-100"
    >
      {/* Layer 0: Gambar cover latar */}
      <img
        src={media.coverImage.src}
        alt={media.coverImage.alt}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full transform-gpu object-cover object-center"
      />

      {/* Layer 10: Overlay gelap */}
      <div
        className="pointer-events-none absolute inset-0 z-10 bg-stone-950"
        style={{ opacity: layout.overlayOpacity }}
      />

      {/* Layer 20: Gambar konten (lingkaran) */}
      <SectionMotion
        presetKey={animationPreset}
        inView
        delay={0.1}
        className="relative z-20 flex w-full flex-col items-center"
      >
        <div className="mx-auto aspect-square w-[4rem] overflow-hidden rounded-full bg-stone-900 shadow-lg">
          <img
            src={media.quoteImage.src}
            alt={media.quoteImage.alt}
            className="h-full w-full object-cover object-center"
          />
        </div>
      </SectionMotion>

      {/* Layer 20: Teks kutipan & sumber */}
      <SectionMotion
        presetKey={animationPreset}
        inView
        delay={0.25}
        className="relative z-20 flex w-full max-w-md flex-col items-center gap-8"
      >
        <blockquote
          className="text-[12px] leading-[1.9] font-normal text-stone-100"
          style={{ fontFamily: getFontFamily(typography.quoteFont) }}
        >
          &ldquo;{content.quote}&rdquo;
        </blockquote>

        {content.source && (
          <p
            className="text-base text-stone-100"
            style={{ fontFamily: getFontFamily(typography.sourceFont) }}
          >
            {content.source}
          </p>
        )}
      </SectionMotion>
    </section>
  );
}
