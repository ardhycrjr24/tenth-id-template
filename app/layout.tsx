import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const sans = localFont({
  src: "./fonts/reddit-sans-latin-wght-normal.woff2",
  variable: "--font-sans",
  display: "swap",
  weight: "200 900",
});
const serif = localFont({
  src: "./fonts/hedvig-letters-serif-latin-400-normal.woff2",
  variable: "--font-serif",
  display: "swap",
  weight: "400",
});

export const metadata: Metadata = {
  keywords: [
    "template landing page",
    "Next.js",
    "Tailwind CSS",
    "shadcn/ui",
    "landing page bahasa Indonesia",
    "freelancer",
    "pajak freelancer",
  ],
  title: "Anak Terubuk Dev — Belanjakan yang milikmu. Sisanya sudah disisihkan.",
  description:
    "Kartu rekaan untuk freelancer: setiap pembayaran dibagi saat masuk, jadi porsi pajak sudah disisihkan sebelum bisa terpakai.",
};

export const viewport: Viewport = {
  themeColor: "#f6eef4",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
