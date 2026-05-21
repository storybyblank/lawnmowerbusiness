import type { Metadata } from "next";
import { Inter, Bebas_Neue } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import MusicPlayer from "@/components/music-player";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "King K's C and L LLC | Real Lawn Care, Real Prices",
  description: "Get a real price for your lawn right now. Book in 60 seconds. No hidden fees. Serving your neighborhood.",
  openGraph: {
    title: "King K's C and L LLC",
    description: "Real lawn care from your community. See your price now, book in 60 seconds.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${bebasNeue.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {/* Grain overlay — gives the urban grit feel */}
        <div className="grain-overlay" aria-hidden="true" />
        {children}
        <MusicPlayer />
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
