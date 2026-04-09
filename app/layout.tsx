import type { Metadata } from "next";
import { Outfit, JetBrains_Mono, DM_Sans } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Nexora — Softverska rješenja novog doba",
  description:
    "ERP/MES aplikacije, web stranice i mobilne aplikacije. Nexora gradi softver koji transformiše vaše poslovanje.",
  keywords: "ERP, MES, softver, web razvoj, mobilne aplikacije, Bosnia, BiH",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="bs" className={`${outfit.variable} ${jetbrainsMono.variable} ${dmSans.variable} dark`}>
      <body className="bg-black text-white">{children}</body>
    </html>
  );
}