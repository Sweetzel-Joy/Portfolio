import type { Metadata, Viewport } from "next";
import { Geist_Mono, Montserrat } from "next/font/google";

import { Preloader } from "@/components/layout/Preloader";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { contact, profile } from "@/data/resume";

import "./globals.css";

/* Montserrat carries everything, headings and body alike — globals.css points
   both --font-display and --font-sans at this one variable, so it is loaded
   once rather than twice under two names. Google serves it as a variable font,
   so the whole 100-900 range comes across in a single file.
   Self-hosted via next/font — no runtime request to Google. */
const display = Montserrat({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const mono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${profile.fullName} — ${profile.title}`,
  description: profile.bio,
  keywords: [
    "Full Stack Web Developer",
    "Vue.js",
    "React",
    "Next.js",
    "Node.js",
    "PHP",
    "MySQL",
    "MSSQL",
    profile.fullName,
  ],
  authors: [{ name: profile.fullName, url: contact.github }],
  creator: profile.fullName,
  openGraph: {
    title: `${profile.fullName} — ${profile.title}`,
    description: profile.bio,
    type: "profile",
    locale: "en_PH",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      // `dark` is permanent — the silver-metal theme has no light counterpart.
      className={`dark ${display.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body className="grain bg-void text-foreground relative min-h-screen">
        <Preloader />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
