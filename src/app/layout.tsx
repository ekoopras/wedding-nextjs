// src/app/layout.tsx
import type { Metadata, Viewport } from "next";
import { allFontVariables } from "@/config/fontRegistry";
import "./globals.css";

const siteUrl = "https://inv-arahub.vercel.app"; // ganti dengan URL tujuan kamu (tanpa "/" di akhir)
const defaultTitle = "Undangan Pernikahan — Nia & Agung";
const defaultDescription =
  "ini adalah link undangan pernikahan digital, jika diklik akan mengarah ke browser bukan aplikasi";
const sharedImage = "/images/meta/og-wedding.jpg"; // sesuaikan nama file di public/images/meta/

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: defaultTitle,
  description: defaultDescription,
  openGraph: {
    title: defaultTitle,
    description: defaultDescription,
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: sharedImage,
        width: 1200,
        height: 630,
        alt: defaultTitle,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [sharedImage],
  },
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
