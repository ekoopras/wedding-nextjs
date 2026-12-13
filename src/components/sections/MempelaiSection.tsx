// src/components/sections/MempelaiSection.tsx
"use client";

import defaultMempelaiData from "@/data/sections/mempelai.json";
import { SectionMotion } from "@/components/motion/SectionMotion";

export type MempelaiData = typeof defaultMempelaiData;

interface MempelaiSectionProps {
  data?: MempelaiData;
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

interface PersonProfile {
  nickname: string;
  fullName: string;
  childOrder: string;
  parents: string;
  // instagram?: string;
}

// function getInstagramUrl(value: string): string {
//   if (value.startsWith("http")) return value;
//   return `https://instagram.com/${value.replace("@", "")}`;
// }

// function InstagramIcon() {
//   return (
//     <svg
//       viewBox="0 0 24 24"
//       className="h-4 w-4"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//       aria-hidden="true"
//     >
//       <rect x="3" y="3" width="18" height="18" rx="5" />
//       <circle cx="12" cy="12" r="4" />
//       <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
//     </svg>
//   );
// }

export function MempelaiSection({
  data = defaultMempelaiData,
}: MempelaiSectionProps) {
  const { sectionId, animationPreset, layout, typography, media, content } =
    data;

  const isGroomFirst = content.displayOrder === "groom-first";

  const firstPerson: PersonProfile = isGroomFirst
    ? content.groom
    : content.bride;
  const firstImage = isGroomFirst ? media.groom : media.bride;

  const secondPerson: PersonProfile = isGroomFirst
    ? content.bride
    : content.groom;
  const secondImage = isGroomFirst ? media.bride : media.groom;

  const renderPersonBlock = (
    person: PersonProfile,
    image: { src: string; alt: string },
    baseDelay: number
  ) => (
    <div className="flex w-full flex-col items-center">
      {/* <SectionMotion
        presetKey={animationPreset}
        inView
        delay={baseDelay}
        className="flex w-full justify-center"
      >
        <div className="h-[17rem] w-[10rem] overflow-hidden rounded-full border-2 border-white bg-stone-200 shadow-lg">
          <img
            src={image.src}
            alt={image.alt}
            className="h-full w-full object-cover object-center"
          />
        </div>
      </SectionMotion> */}

      <SectionMotion
        presetKey={animationPreset}
        inView
        delay={baseDelay + 0.15}
        className="mt-8 flex flex-col items-center"
      >
        <h3
          className="text-3xl leading-snug font-normal tracking-wide text-stone-900"
          style={{ fontFamily: getFontFamily(typography.nameFont) }}
        >
          {person.fullName}
        </h3>

        <p
          className="mt-4 max-w-[17rem] text-sm leading-relaxed text-stone-700"
          style={{ fontFamily: getFontFamily(typography.detailFont) }}
        >
          {person.childOrder} {person.parents}
        </p>

        {/* {person.instagram && (
          <a
            href={getInstagramUrl(person.instagram)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram ${person.fullName}`}
            className="mt-4 flex h-8 w-8 items-center justify-center rounded-full bg-black text-white"
          >
            <InstagramIcon />
          </a>
        )} */}
      </SectionMotion>
    </div>
  );

  return (
    <section
      id={sectionId}
      style={{ maxWidth: layout.maxWidth }}
      className="relative mx-auto w-full overflow-hidden bg-stone-100 px-6 py-14 text-center text-stone-900"
    >
      {/* Layer 0: Gambar latar statis (tanpa overlay) */}
      <img
        src={media.backgroundImage.src}
        alt={media.backgroundImage.alt}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full transform-gpu object-cover object-center"
      />

      {/* Layer 20: Kartu konten */}
      <div className="relative z-20 flex w-full flex-col items-center rounded-2xl bg-white/80 px-6 py-12 shadow-xl backdrop-blur-[0.1px]">
        {/* Pembuka */}
        <SectionMotion
          presetKey={animationPreset}
          inView
          delay={0.05}
          className="flex max-w-sm flex-col items-center gap-5"
        >
          <p
            className="text-[15px] font-semibold text-stone-900"
            style={{ fontFamily: getFontFamily(typography.detailFont) }}
          >
            {content.title}
          </p>

          <p
            className="text-[12px] font-medium leading-relaxed text-stone-700"
            style={{ fontFamily: getFontFamily(typography.detailFont) }}
          >
            {content.openingText}
          </p>
        </SectionMotion>

        {/* Mempelai pertama, penghubung, mempelai kedua */}
        <div className="mt-10 flex w-full flex-col items-center gap-6">
          {renderPersonBlock(firstPerson, firstImage, 0.15)}

          <SectionMotion
            presetKey={animationPreset}
            inView
            delay={0.2}
            className="flex items-center justify-center"
          >
            <span
              className="text-4xl italic text-stone-800"
              style={{ fontFamily: getFontFamily(typography.nameFont) }}
            >
              {content.connector}
            </span>
          </SectionMotion>

          {renderPersonBlock(secondPerson, secondImage, 0.25)}
        </div>
      </div>
    </section>
  );
}
