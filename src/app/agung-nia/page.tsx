// src/app/agung-nia/page.tsx
"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { formatGuestParam } from "@/lib/formatGuest";
import animationsConfig from "@/data/animations.json";
import sampulData from "@/data/agung-nia/sampul.json";
import openingData from "@/data/agung-nia/opening.json";
import quoteData from "@/data/agung-nia/quote.json";
import mempelaiData from "@/data/agung-nia/mempelai.json";
import acaraData from "@/data/agung-nia/acara.json";
import lovestoryData from "@/data/agung-nia/lovestory.json";
import galleryData from "@/data/agung-nia/gallery.json";
import ucapanData from "@/data/agung-nia/ucapan.json";
import penutupData from "@/data/agung-nia/penutup.json";
import musicDataA from "@/data/agung-nia/music.json";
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
              slug="agung-nia"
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
