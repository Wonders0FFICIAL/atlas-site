import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { NAME, SITE_URL } from "@/lib/site";

const geist = localFont({
  src: "./fonts/geist.woff2",
  variable: "--font-geist",
  weight: "100 900",
  display: "swap",
});

const mono = localFont({
  src: "./fonts/jetbrains-mono.woff2",
  variable: "--font-mono",
  weight: "100 800",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  openGraph: { type: "website", siteName: NAME },
  twitter: { card: "summary_large_image" },
  title: "Atlas – Message passing over shared memory",
  description:
    "Atlas is a message passing IPC API for shared memory. atlas-web is a Rust web framework built to sit on top of it.",
};

export const viewport: Viewport = {
  themeColor: "#0A0A0C",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
