import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono, Space_Mono } from "next/font/google";
import "./globals.css";
import { BackgroundLayer } from "@/components/BackgroundLayer";
import { Scanlines } from "@/components/Scanlines";
import { TopNav } from "@/components/TopNav";
import { Footer } from "@/components/Footer";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "SYS_OS // TERMINAL",
  description: "Tobin Elavathil — terminal portfolio.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${spaceMono.variable} bg-background text-on-surface font-terminal-code text-terminal-code`}
      >
        <BackgroundLayer />
        <Scanlines />
        <TopNav dir="/USER/PORTFOLIO/SRC" />
        <main className="relative flex h-screen w-screen items-center justify-center pb-8 pt-12">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
