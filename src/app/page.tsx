// src/app/page.tsx
"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { SampulSection } from "@/components/sections/SampulSection";
import { OpeningSection } from "@/components/sections/OpeningSection";
import { QuoteSection } from "@/components/sections/QuoteSection";

const SWEEP_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

function UndanganContent() {
  const searchParams = useSearchParams();
  const guestName = searchParams.get("to") ?? undefined;
  const [isOpened, setIsOpened] = useState(false);

  const handleOpenInvitation = () => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    setIsOpened(true);
  };

  return (
    <main className="relative min-h-[100svh] w-full overflow-x-hidden bg-stone-950">
      <div
        className={`relative mx-auto w-full max-w-[430px] overflow-hidden bg-stone-950 ${
          isOpened ? "min-h-[100svh]" : "h-[100svh]"
        }`}
      >
        {/* Halaman undangan: dirender di belakang sampul, terpotong setinggi layar sebelum dibuka */}
        <div className="flex w-full flex-col">
          <OpeningSection />
          <QuoteSection />
        </div>

        {/* Sampul menutupi, lalu disapu ke atas */}
        <AnimatePresence initial={false}>
          {!isOpened && (
            <motion.div
              key="sampul-view"
              initial={{ y: 0 }}
              animate={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ duration: 0.9, ease: SWEEP_EASE }}
              className="absolute inset-x-0 top-0 z-50 h-[100svh] w-full will-change-transform"
            >
              <SampulSection
                guestName={guestName}
                onOpenInvitation={handleOpenInvitation}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<div className="min-h-[100svh] bg-stone-950" />}>
      <UndanganContent />
    </Suspense>
  );
}
