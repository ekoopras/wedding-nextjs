// src/app/nia-agung/page.tsx
"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { formatGuestParam } from "@/lib/formatGuest";
import animationsConfig from "@/data/animations.json";
import sampulData from "@/data/nia-agung/sampul.json";
import openingData from "@/data/nia-agung/opening.json";
import quoteData from "@/data/nia-agung/quote.json";
import mempelaiData from "@/data/nia-agung/mempelai.json";
import acaraData from "@/data/nia-agung/acara.json";
import lovestoryData from "@/data/nia-agung/lovestory.json";
import galleryData from "@/data/nia-agung/gallery.json";
import ucapanData from "@/data/nia-agung/ucapan.json";
import penutupData from "@/data/nia-agung/penutup.json";
import musicDataA from "@/data/nia-agung/music.json";
import { SampulSection } from "@/components/sections/SampulSection";
import { OpeningSection } from "@/components/sections/OpeningSection";
import { QuoteSection } from "@/components/sections/QuoteSection";
import { MempelaiSection } from "@/components/sections/MempelaiSection";
import { AcaraSection } from "@/components/sections/AcaraSection";
import { LoveStorySection } from "@/components/sections/LoveStorySection";
import { GallerySection } from "@/components/sections/GallerySection";
import { PenutupSection } from "@/components/sections/PenutupSection";
import { UcapanSection } from "@/components/sections/UcapanSection";
import { MusicPlayer } from "@/components/sections/MusicPlayer";

type EaseTuple = [number, number, number, number];

function NamaANamaBContent() {
  const searchParams = useSearchParams();
  const guestName = formatGuestParam(searchParams.get("to"));
  const [isOpened, setIsOpened] = useState(false);
  const [openCount, setOpenCount] = useState(0);

  const { sampulExit, bodyEnter } = animationsConfig.pageTransition;

  const handleOpenInvitation = () => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    setIsOpened(true);
    setOpenCount((prev) => prev + 1);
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
            <OpeningSection data={openingData} />
            <QuoteSection data={quoteData} />
            <MempelaiSection data={mempelaiData} />
            <AcaraSection data={acaraData} />
            {/* <LoveStorySection data={lovestoryData} /> */}
            <GallerySection data={galleryData} />
            <UcapanSection
              data={ucapanData}
              slug="nia-agung"
              guestName={guestName}
            />
            <PenutupSection data={penutupData} />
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
                data={sampulData}
                guestName={guestName}
                onOpenInvitation={handleOpenInvitation}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tombol kontrol musik tetap melayang di layar */}
        <MusicPlayer
          data={musicDataA}
          autoPlayTrigger={openCount}
          isOpened={isOpened}
        />
      </div>
    </main>
  );
}

export default function NamaANamaBPage() {
  return (
    <Suspense fallback={<div className="min-h-[100svh] bg-stone-950" />}>
      <NamaANamaBContent />
    </Suspense>
  );
}
