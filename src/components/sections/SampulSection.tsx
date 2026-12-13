// src/components/sections/SampulSection.tsx
"use client";

import defaultSampulData from "@/data/sections/sampul.json";
import { getFontFamily } from "@/config/fontRegistry";
import { SectionMotion } from "@/components/motion/SectionMotion";

export type SampulData = typeof defaultSampulData;

interface SampulSectionProps {
  data?: SampulData;
  guestName?: string;
  onOpenInvitation?: () => void;
}

export function SampulSection({
  data = defaultSampulData,
  guestName,
  onOpenInvitation,
}: SampulSectionProps) {
  const { typography, content, animationPreset, sectionId } = data;
  const { bride, groom, separator, displayOrder } = content.couple;
  const { imageUrl, alt, overlayOpacity } = content.background;

  const firstPerson =
    displayOrder === "groom-first" ? groom.nickname : bride.nickname;
  const secondPerson =
    displayOrder === "groom-first" ? bride.nickname : groom.nickname;
  const finalGuestName = guestName?.trim() || content.guest.defaultName;

  return (
    <section
      id={sectionId}
      className="relative flex min-h-dvh w-full flex-col items-center justify-between overflow-hidden bg-stone-950 px-6 py-12 text-center text-stone-100"
    >
      {/* Layer 0: Gambar latar */}
      <img
        src={imageUrl}
        alt={alt}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-center"
      />

      {/* Layer 10: Overlay gelap agar teks terbaca */}
      <div
        className="pointer-events-none absolute inset-0 z-10 bg-stone-950"
        style={{ opacity: overlayOpacity }}
      />

      {/* Layer 20: Konten utama */}
      <div className="relative z-20 mt-12 flex flex-col items-center gap-3">
        <SectionMotion presetKey={animationPreset} delay={0.5}>
          <p
            className="text-sm tracking-[0.25em] uppercase"
            style={{ fontFamily: getFontFamily(typography.kickerFont) }}
          >
            {content.kicker}
          </p>
        </SectionMotion>

        <SectionMotion presetKey={animationPreset} delay={1}>
          <h1
            className="text-5xl leading-tight font-normal tracking-wide"
            style={{ fontFamily: getFontFamily(typography.coupleNameFont) }}
          >
            <span>{firstPerson}</span>
            <span className="mx-2 text-3xl italic">{separator}</span>
            <span>{secondPerson}</span>
          </h1>
        </SectionMotion>
      </div>

      <div className="relative z-20 mb-14 flex w-full flex-col items-center gap-4">
        <SectionMotion presetKey={animationPreset} delay={1.5}>
          <div
            className="mb-5 flex flex-col items-center space-y-4 text-stone-200"
            style={{ fontFamily: getFontFamily(typography.guestFont) }}
          >
            <p className="text-xs tracking-wide opacity-85">
              {content.guest.greeting}
            </p>
            <p className="text-lg font-bold">{finalGuestName}</p>
          </div>
        </SectionMotion>

        <SectionMotion presetKey={animationPreset} delay={2}>
          <button
            type="button"
            onClick={onOpenInvitation}
            style={{ fontFamily: getFontFamily(typography.buttonFont) }}
            className="rounded-full border border-white bg-white px-5 py-1.5 text-sm font-medium text-stone-950 shadow-sm transition active:scale-95"
          >
            {content.ctaButton.label}
          </button>
        </SectionMotion>
      </div>
    </section>
  );
}
