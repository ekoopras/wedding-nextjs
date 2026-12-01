// src/app/page.tsx
"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SampulSection } from "@/components/sections/SampulSection";

function SampulContent() {
  const searchParams = useSearchParams();
  const guestName = searchParams.get("to") ?? undefined;
  const [isOpened, setIsOpened] = useState(false);

  const handleOpenInvitation = () => {
    setIsOpened(true);
    // Nanti bisa diarahkan ke section berikutnya (misal: #mempelai)
    const nextEl = document.getElementById("mempelai");
    nextEl?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="relative flex min-h-dvh w-full flex-col">
      <SampulSection
        guestName={guestName}
        onOpenInvitation={handleOpenInvitation}
      />
    </main>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-stone-50" />}>
      <SampulContent />
    </Suspense>
  );
}
