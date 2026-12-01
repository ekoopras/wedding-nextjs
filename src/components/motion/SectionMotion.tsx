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
  delay?: number;
  inView?: boolean;
}

export function SectionMotion({
  children,
  presetKey,
  className = "",
  id,
  delay = 0,
  inView = false,
}: SectionMotionProps) {
  const key = (
    presetKey && presetKey in animationsData.presets
      ? presetKey
      : animationsData.defaultPreset
  ) as PresetKey;

  const preset = animationsData.presets[key];
  const mergedTransition: Transition = {
    ...(preset.transition as Transition),
    delay,
  };

  if (inView) {
    return (
      <motion.section
        id={id}
        initial={preset.initial as TargetAndTransition}
        whileInView={preset.animate as TargetAndTransition}
        viewport={{ once: true, amount: "some" }}
        exit={preset.exit as TargetAndTransition}
        transition={mergedTransition}
        className={className}
      >
        {children}
      </motion.section>
    );
  }

  return (
    <motion.section
      id={id}
      initial={preset.initial as TargetAndTransition}
      animate={preset.animate as TargetAndTransition}
      exit={preset.exit as TargetAndTransition}
      transition={mergedTransition}
      className={className}
    >
      {children}
    </motion.section>
  );
}
