// src/components/sections/UcapanSection.tsx
"use client";

import { FormEvent, useEffect, useState } from "react";
import defaultUcapanData from "@/data/sections/ucapan.json";
import { SectionMotion } from "@/components/motion/SectionMotion";
import { supabase } from "@/lib/supabase";

export type UcapanData = typeof defaultUcapanData;

interface WishItem {
  id: string;
  slug: string;
  name: string;
  message: string;
  created_at: string;
}

interface UcapanSectionProps {
  data?: UcapanData;
  slug?: string;
  guestName?: string;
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

function formatWishDate(dateString: string): string {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "";

  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function UcapanSection({
  data = defaultUcapanData,
  slug = "namaA-namaB",
  guestName,
}: UcapanSectionProps) {
  const { sectionId, animationPreset, layout, typography, media, content } =
    data;

  const [senderName, setSenderName] = useState(guestName?.trim() ?? "");
  const [message, setMessage] = useState("");
  const [wishes, setWishes] = useState<WishItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (guestName?.trim()) {
      setSenderName(guestName.trim());
    }
  }, [guestName]);

  useEffect(() => {
    let isMounted = true;

    async function fetchWishes() {
      setIsLoading(true);
      setErrorMessage(null);

      const { data: rows, error } = await supabase
        .from("ucapan")
        .select("id, slug, name, message, created_at")
        .eq("slug", slug)
        .order("created_at", { ascending: false });

      if (!isMounted) return;

      if (error) {
        console.error("Supabase select error:", error);
        setErrorMessage(`Gagal memuat ucapan: ${error.message}`);
      } else {
        setWishes((rows as WishItem[]) ?? []);
      }

      setIsLoading(false);
    }

    fetchWishes();

    return () => {
      isMounted = false;
    };
  }, [slug]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const cleanName = senderName.trim();
    const cleanMessage = message.trim();

    if (!cleanName || !cleanMessage || isSubmitting) return;

    setIsSubmitting(true);
    setErrorMessage(null);

    const { data: created, error } = await supabase
      .from("ucapan")
      .insert({
        slug,
        name: cleanName,
        message: cleanMessage,
      })
      .select("id, slug, name, message, created_at")
      .single();

    setIsSubmitting(false);

    if (error) {
      console.error("Supabase insert error:", error);
      setErrorMessage(`Gagal menyimpan ucapan: ${error.message}`);
      return;
    }

    if (created) {
      setWishes((prev) => [created as WishItem, ...prev]);
      setMessage("");
    }
  };

  return (
    <section
      id={sectionId}
      style={{ maxWidth: layout.maxWidth }}
      className="relative mx-auto flex min-h-dvh w-full flex-col items-center justify-center gap-8 overflow-hidden bg-stone-950 px-6 py-16 text-center text-stone-100"
    >
      {/* Layer 0: Gambar latar */}
      <img
        src={media.backgroundImage.src}
        alt={media.backgroundImage.alt}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-center"
      />

      {/* Layer 10: Overlay gelap agar teks terbaca */}
      <div
        className="pointer-events-none absolute inset-0 z-10 bg-stone-950"
        style={{ opacity: layout.overlayOpacity }}
      />

      {/* Layer 20: Header & Form */}
      <SectionMotion
        presetKey={animationPreset}
        inView
        delay={0.05}
        className="relative z-20 flex w-full max-w-sm flex-col items-center gap-3"
      >
        <h2
          className="text-3xl leading-tight font-normal tracking-wide text-stone-100"
          style={{ fontFamily: getFontFamily(typography.titleFont) }}
        >
          {content.title}
        </h2>

        <p
          className="text-sm leading-relaxed text-stone-200"
          style={{ fontFamily: getFontFamily(typography.detailFont) }}
        >
          {content.subtitle}
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-3 flex w-full flex-col gap-3 rounded-2xl border border-stone-200/20 bg-stone-950/65 p-5 text-left backdrop-blur-xs"
        >
          <input
            type="text"
            value={senderName}
            onChange={(e) => setSenderName(e.target.value)}
            placeholder={content.namePlaceholder}
            required
            className="w-full rounded-xl border border-stone-200/25 bg-stone-900/80 px-4 py-2.5 text-sm text-stone-100 placeholder:text-stone-400 focus:border-stone-200 focus:outline-none"
            style={{ fontFamily: getFontFamily(typography.detailFont) }}
          />

          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={content.messagePlaceholder}
            required
            className="w-full resize-none rounded-xl border border-stone-200/25 bg-stone-900/80 px-4 py-2.5 text-sm text-stone-100 placeholder:text-stone-400 focus:border-stone-200 focus:outline-none"
            style={{ fontFamily: getFontFamily(typography.detailFont) }}
          />

          {errorMessage && (
            <p className="text-xs text-rose-300">{errorMessage}</p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-1 rounded-full border border-white bg-white px-5 py-2 text-sm font-medium text-stone-950 transition active:scale-95 disabled:opacity-60"
            style={{ fontFamily: getFontFamily(typography.detailFont) }}
          >
            {isSubmitting ? content.submittingLabel : content.submitLabel}
          </button>
        </form>
      </SectionMotion>

      {/* Layer 20: Daftar Ucapan dari Supabase */}
      <div className="relative z-20 flex max-h-80 w-full max-w-sm flex-col gap-3 overflow-y-auto pr-1 text-left">
        {isLoading ? (
          <p className="rounded-2xl border border-stone-200/15 bg-stone-950/55 p-4 text-center text-sm text-stone-300">
            Memuat ucapan...
          </p>
        ) : wishes.length === 0 ? (
          <p className="rounded-2xl border border-stone-200/15 bg-stone-950/55 p-4 text-center text-sm text-stone-300">
            {content.emptyText}
          </p>
        ) : (
          wishes.map((wish) => (
            <div
              key={wish.id}
              className="flex flex-col gap-1 rounded-2xl border border-stone-200/20 bg-stone-950/60 px-4 py-3.5 backdrop-blur-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="text-base font-medium text-stone-100"
                  style={{ fontFamily: getFontFamily(typography.titleFont) }}
                >
                  {wish.name}
                </span>
                <span className="text-[11px] text-stone-400">
                  {formatWishDate(wish.created_at)}
                </span>
              </div>
              <p
                className="text-sm leading-relaxed text-stone-200"
                style={{ fontFamily: getFontFamily(typography.detailFont) }}
              >
                {wish.message}
              </p>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
