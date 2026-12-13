// src/components/sections/LoveStorySection.tsx
"use client";

import defaultLovestoryData from "@/data/sections/lovestory.json";
import { SectionMotion } from "@/components/motion/SectionMotion";

export type LoveStoryData = typeof defaultLovestoryData;

interface LoveStorySectionProps {
  data?: LoveStoryData;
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

interface StoryItem {
  id: string;
  title: string;
  deskripsi: string;
}

export function LoveStorySection({
  data = defaultLovestoryData,
}: LoveStorySectionProps) {
  const { sectionId, animationPreset, layout, typography, media, content } =
    data;

  const stories = content.stories as StoryItem[];

  const img2 =
    (media as { img2?: { src: string; alt: string } }).img2 ?? media.img;

  return (
    <section
      id={sectionId}
      style={{ maxWidth: layout.maxWidth }}
      className="relative mx-auto w-full overflow-hidden bg-stone-950 px-6 py-16 text-center text-stone-100"
    >
      {/* Layer 0: Gambar latar statis (tanpa overlay) */}
      <img
        src={media.backgroundImage.src}
        alt={media.backgroundImage.alt}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full transform-gpu object-cover object-center"
      />

      <div className="relative z-20 flex w-full flex-col items-center">
        {/* Judul utama */}
        <SectionMotion
          presetKey={animationPreset}
          inView
          delay={0.05}
          className="flex flex-col items-center"
        >
          <h2
            className="text-4xl leading-tight font-normal tracking-wide text-amber-100"
            style={{ fontFamily: getFontFamily(typography.titleFont) }}
          >
            {content.title}
          </h2>
        </SectionMotion>

        {/* Dua foto saling tumpang tindih */}
        <SectionMotion
          presetKey={animationPreset}
          inView
          delay={0.15}
          className="mt-14 w-full"
        >
          <div className="relative h-[17rem] w-full">
            {/* Foto 1: kiri atas, sudut kiri-atas membulat */}
            <div className="absolute left-0 top-0 h-[10.5rem] w-[12rem] overflow-hidden rounded-tl-[5rem] bg-stone-900">
              <img
                src={media.img.src}
                alt={media.img.alt}
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* Foto 2: kanan bawah, sudut kanan-atas & kiri-bawah membulat */}
            <div className="absolute bottom-0 right-0 h-[10.5rem] w-[13.5rem] overflow-hidden rounded-bl-[5rem] rounded-tr-[5rem] bg-stone-900">
              <img
                src={img2.src}
                alt={img2.alt}
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </SectionMotion>

        {/* Daftar bab kisah cinta (tanpa kartu) */}
        <div className="mt-12 flex w-full flex-col gap-6">
          {stories.map((story, index) => (
            <SectionMotion
              key={story.id}
              presetKey={animationPreset}
              inView
              delay={0.1 + index * 0.1}
              className="flex w-full flex-col items-center gap-2"
            >
              <h3
                className="text-xl font-normal tracking-wide text-amber-100"
                style={{ fontFamily: getFontFamily(typography.titleFont) }}
              >
                {story.title}
              </h3>

              <p
                className="text-base leading-relaxed text-stone-100"
                style={{ fontFamily: getFontFamily(typography.detailFont) }}
              >
                {story.deskripsi}
              </p>
            </SectionMotion>
          ))}
        </div>
      </div>
    </section>
  );
}
