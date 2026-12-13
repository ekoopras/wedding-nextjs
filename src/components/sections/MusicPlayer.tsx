// src/components/MusicPlayer.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import defaultMusicData from "@/data/sections/music.json";

export type MusicData = typeof defaultMusicData;

interface MusicPlayerProps {
  data?: MusicData;
  autoPlayTrigger?: number;
  isOpened?: boolean;
}

function DiscIcon({ isPlaying }: { isPlaying: boolean }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={`h-6 w-6 transition-transform duration-500 ${
        isPlaying ? "animate-spin" : ""
      }`}
      style={isPlaying ? { animationDuration: "5s" } : undefined}
    >
      {/* Lingkaran luar piringan */}
      <circle
        cx="18"
        cy="18"
        r="14.5"
        stroke="currentColor"
        strokeWidth="2.8"
      />
      {/* Lengkungan pantulan/alur di sisi kiri bawah */}
      <path
        d="M8.8 17.5A9.2 9.2 0 0 0 16.5 27"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Label tengah */}
      <circle cx="18" cy="18" r="4.2" fill="currentColor" />
      {/* Lubang tengah piringan */}
      <circle cx="18" cy="18" r="1.4" className="fill-stone-950" />
    </svg>
  );
}

export function MusicPlayer({
  data = defaultMusicData,
  autoPlayTrigger = 0,
  isOpened = true,
}: MusicPlayerProps) {
  const { enabled, src, volume, loop, labels } = data;

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const isMusicActive = enabled !== false && Boolean(src);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume =
      typeof volume === "number" ? Math.min(Math.max(volume, 0), 1) : 0.4;
    audio.loop = loop !== false;
  }, [volume, loop, src]);

  useEffect(() => {
    if (!isMusicActive || autoPlayTrigger === 0) return;

    const audio = audioRef.current;
    if (!audio) return;

    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  }, [autoPlayTrigger, isMusicActive]);

  const handleToggle = async () => {
    const audio = audioRef.current;
    if (!audio || !isMusicActive) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  if (!isMusicActive) return null;

  return (
    <>
      <audio ref={audioRef} src={src} preload="metadata" />

      {isOpened && (
        <button
          type="button"
          onClick={handleToggle}
          aria-label={isPlaying ? labels.pause : labels.play}
          title={isPlaying ? labels.pause : labels.play}
          className={`fixed right-4 bottom-4 z-50 flex h-10 w-10 items-center justify-center rounded-full border border-stone-200/25 bg-stone-950/75 shadow-lg backdrop-blur-md transition active:scale-95 ${
            isPlaying ? "text-stone-100" : "text-stone-400"
          }`}
        >
          <DiscIcon isPlaying={isPlaying} />
        </button>
      )}
    </>
  );
}
