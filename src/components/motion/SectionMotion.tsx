"use client";

import {
  motion,
  type TargetAndTransition,
  type Transition,
} from "framer-motion";
import animationsData from "@/data/animations.json";

type PresetKey = keyof typeof animationsData.presets;
type BezierTuple = [number, number, number, number];

const DEFAULT_EASE: BezierTuple = [0.22, 1, 0.36, 1];

function toBezierTuple(ease: unknown): BezierTuple {
  if (
    Array.isArray(ease) &&
    ease.length === 4 &&
    ease.every((item) => typeof item === "number")
  ) {
    return [ease[0], ease[1], ease[2], ease[3]];
  }
  return DEFAULT_EASE;
}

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
  const rawTransition = preset.transition as {
    duration?: number;
    ease?: unknown;
    [key: string]: unknown;
  };

  const mergedTransition: Transition = {
    ...rawTransition,
    ease: toBezierTuple(rawTransition.ease),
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
