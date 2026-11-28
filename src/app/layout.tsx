import type { Metadata } from "next";
import { Cinzel, Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Miss Magic · A Hogwarts Birthday Enchantment",
  description:
    "An interactive Hogwarts-inspired birthday universe crafted exclusively for Miss Magic.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${cormorant.variable} ${inter.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#080D20] text-[#F6EEDC] antialiased selection:bg-[#D5B16D]/30 selection:text-[#FFE3A1] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
