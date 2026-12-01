// src/app/layout.tsx
import type { Metadata, Viewport } from "next";
import { allFontVariables } from "@/config/fontRegistry";
import "./globals.css";

export const metadata: Metadata = {
  title: "Undangan Pernikahan — Aisyah & Raka",
  description: "Undangan pernikahan digital",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#1c1917",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={allFontVariables}>
      <body className="min-h-dvh bg-stone-900 text-stone-900 antialiased selection:bg-stone-300">
        <div className="mx-auto flex min-h-dvh w-full max-w-[430px] flex-col bg-stone-50 shadow-2xl">
          {children}
        </div>
      </body>
    </html>
  );
}
