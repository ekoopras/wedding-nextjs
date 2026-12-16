// src/components/sections/GallerySection.tsx
"use client";

import defaultGalleryData from "@/data/sections/gallery.json";
import { SectionMotion } from "@/components/motion/SectionMotion";

export type GalleryData = typeof defaultGalleryData;

interface GallerySectionProps {
  data?: GalleryData;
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

interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
}

export function GallerySection({
  data = defaultGalleryData,
}: GallerySectionProps) {
  const { sectionId, animationPreset, layout, typography, media, content } =
    data;

  const photos = content.photos as GalleryPhoto[];

  // Opsional: video di atas grid (tambahkan "video": { "src": "...", "poster": "..." } di media)
  const video = (media as { video?: { src: string; poster?: string } }).video;

  return (
    <section
      id={sectionId}
      style={{ maxWidth: layout.maxWidth }}
      className="relative mx-auto w-full overflow-hidden bg-stone-100 px-4 py-12 text-center text-stone-900"
    >
      {/* Layer 0: Gambar latar statis (tanpa overlay) */}
      <img
        src={media.backgroundImage.src}
        alt={media.backgroundImage.alt}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full transform-gpu object-cover object-center"
      />

      {/* Layer 20: Kartu konten */}
      <div className="relative z-20 flex w-full flex-col items-center rounded-2xl bg-white/85 px-6 py-12 shadow-xl">
        {/* Judul & deskripsi */}
        <SectionMotion
          presetKey={animationPreset}
          inView
          delay={0.05}
          className="flex flex-col items-center gap-8"
        >
          <h2
            className="text-5xl leading-tight font-normal tracking-wide text-stone-900"
            style={{ fontFamily: getFontFamily(typography.titleFont) }}
          >
            {content.title}
          </h2>

          <p
            className="text-base leading-relaxed text-stone-900"
            style={{ fontFamily: getFontFamily(typography.detailFont) }}
          >
            {content.deskripsi}
          </p>
        </SectionMotion>

        {/* Video (opsional) */}
        {video && (
          <SectionMotion
            presetKey={animationPreset}
            inView
            delay={0.12}
            className="mt-8 w-full"
          >
            <div className="aspect-video w-full overflow-hidden rounded-2xl bg-black">
              <video
                src={video.src}
                poster={video.poster}
                controls
                playsInline
                preload="metadata"
                className="h-full w-full object-cover"
              />
            </div>
          </SectionMotion>
        )}

        {/* Grid foto */}
        <div className="mt-8 grid w-full grid-cols-2 gap-3.5">
          {photos.map((photo, index) => (
            <SectionMotion
              key={photo.id}
              presetKey={animationPreset}
              inView
              delay={0.1 + (index % 2) * 0.08}
              className="w-full overflow-hidden rounded-2xl bg-stone-200 shadow-md"
            >
              <div className="aspect-square w-full overflow-hidden">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="h-full w-full object-contain object-center"
                />
              </div>
            </SectionMotion>
          ))}
        </div>
      </div>
    </section>
  );
}
