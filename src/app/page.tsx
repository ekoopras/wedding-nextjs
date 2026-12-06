// src/app/page.tsx
"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import animationsConfig from "@/data/animations.json";
import { SampulSection } from "@/components/sections/SampulSection";
import { OpeningSection } from "@/components/sections/OpeningSection";
import { QuoteSection } from "@/components/sections/QuoteSection";
import { MempelaiSection } from "@/components/sections/MempelaiSection";
import { AcaraSection } from "@/components/sections/AcaraSection";
import { LoveStorySection } from "@/components/sections/LoveStorySection";
import { GallerySection } from "@/components/sections/GallerySection";
import { PenutupSection } from "@/components/sections/PenutupSection";

type EaseTuple = [number, number, number, number];

function UndanganContent() {
  const searchParams = useSearchParams();
  const guestName = searchParams.get("to") ?? undefined;
  const [isOpened, setIsOpened] = useState(false);

  const { sampulExit, bodyEnter } = animationsConfig.pageTransition;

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
        {/* Konten utama undangan */}
        <div
          key={isOpened ? "body-opened" : "body-closed"}
          className="flex w-full flex-col"
        >
          <motion.div
            initial={
              isOpened
                ? { opacity: bodyEnter.initialOpacity, y: bodyEnter.initialY }
                : false
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: bodyEnter.duration,
              ease: bodyEnter.ease as EaseTuple,
            }}
            className="flex w-full flex-col"
          >
            <OpeningSection />
            <QuoteSection />
            <MempelaiSection />
            <AcaraSection />
            <LoveStorySection />
            <GallerySection />
            <PenutupSection />
          </motion.div>
        </div>

        {/* Sampul menutupi, lalu disapu ke atas */}
        <AnimatePresence>
          {!isOpened && (
            <motion.div
              key="sampul-view"
              initial={{ y: 0, opacity: 1 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: sampulExit.y, opacity: sampulExit.opacity }}
              transition={{
                duration: sampulExit.duration,
                ease: sampulExit.ease as EaseTuple,
              }}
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