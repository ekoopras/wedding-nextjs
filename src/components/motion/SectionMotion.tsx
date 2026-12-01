// src/components/motion/SectionMotion.tsx
"use client";

import {
  motion,
  type TargetAndTransition,
  type Transition,
} from "framer-motion";
import animationsData from "@/data/animations.json";

type PresetKey = keyof typeof animationsData.presets;

interface SectionMotionProps {
  children: React.ReactNode;
  presetKey?: string;
  className?: string;
  id?: string;
}

export function SectionMotion({
  children,
  presetKey,
  className = "",
  id,
}: SectionMotionProps) {
  const key = (
    presetKey && presetKey in animationsData.presets
      ? presetKey
      : animationsData.defaultPreset
  ) as PresetKey;

  const preset = animationsData.presets[key];

  return (
    <motion.section
      id={id}
      initial={preset.initial as TargetAndTransition}
      animate={preset.animate as TargetAndTransition}
      exit={preset.exit as TargetAndTransition}
      transition={preset.transition as Transition}
      className={className}
    >
      {children}
    </motion.section>
  );
}
