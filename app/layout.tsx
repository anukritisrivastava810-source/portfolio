import type { Metadata } from "next";
import { Inter, Syne, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "./components/layout/SmoothScroll";
import CursorFollower from "./components/ui/CursorFollower";
import ScrollProgress from "./components/layout/ScrollProgress";
import ParticleField from "./components/ui/ParticleField";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://anukritisrivastava.com"),
  title: "Anukriti Srivastava | Award-Winning Developer Portfolio",
  description:
    "Anukriti Srivastava's premium, cinematic, Awwwards-quality developer portfolio. Computer Engineering student at TIET building high-performance web products.",
  keywords: [
    "Anukriti Srivastava",
    "Developer Portfolio",
    "Computer Engineering",
    "Thapar Institute",
    "TIET",
    "Full Stack",
    "FastAPI",
    "Next.js",
  ],
  authors: [{ name: "Anukriti Srivastava" }],
  openGraph: {
    title: "Anukriti Srivastava | Award-Winning Developer Portfolio",
    description:
      "Anukriti Srivastava's premium, cinematic, Awwwards-quality developer portfolio.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${syne.variable} ${jetbrainsMono.variable} h-full antialiased dark`}
      style={{ colorScheme: "dark" }}
    >
      <body className="min-h-full bg-[#111111] text-[#f5f5f5] selection:bg-[#ca2851]/30 selection:text-white antialiased">
        <SmoothScroll>
          <ScrollProgress />
          <CursorFollower />
          <ParticleField />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
