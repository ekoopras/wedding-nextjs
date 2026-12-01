// src/config/fontRegistry.ts
import { Cormorant_Garamond, Cormorant_Upright } from "next/font/google";
import fontsData from "@/data/fonts.json";

export const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant-garamond",
  display: "swap",
});

export const cormorantUpright = Cormorant_Upright({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal"],
  variable: "--font-cormorant-upright",
  display: "swap",
});

export type FontKey = keyof typeof fontsData.fonts;

export function getFontFamily(fontKey: string): string {
  const key = fontKey as FontKey;
  return (
    fontsData.fonts[key]?.fontFamily ??
    fontsData.fonts["cormorant-garamond"].fontFamily
  );
}

export const allFontVariables = `${cormorantGaramond.variable} ${cormorantUpright.variable}`;
