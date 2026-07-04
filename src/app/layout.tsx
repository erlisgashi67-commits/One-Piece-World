import type { Metadata } from "next";
import { Geist, Geist_Mono, Cinzel, Pirata_One } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/op/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
});

const pirataOne = Pirata_One({
  variable: "--font-pirata-one",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "One Piece World — Interactive Grand Line, Bounties & Devil Fruits",
  description:
    "An open-source, interactive One Piece universe. Explore a pannable Grand Line map, a character relationship network, animated bounty progression charts, and a Devil Fruit encyclopedia.",
  keywords: [
    "One Piece",
    "Grand Line",
    "Straw Hat Pirates",
    "Devil Fruit",
    "Bounty",
    "Anime",
    "Data Visualization",
    "Next.js",
    "Open Source",
  ],
  authors: [{ name: "One Piece World Contributors" }],
  openGraph: {
    title: "One Piece World",
    description:
      "Explore the Grand Line, character bonds, bounty progression and Devil Fruits — interactive & open source.",
    siteName: "One Piece World",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "One Piece World",
    description:
      "Interactive Grand Line map, character network, bounty charts & Devil Fruit encyclopedia. Open source.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${cinzel.variable} ${pirataOne.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider>{children}</ThemeProvider>
        <Toaster />
      </body>
    </html>
  );
}
