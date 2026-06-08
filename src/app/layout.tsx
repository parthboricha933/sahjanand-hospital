import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sahjanand Ayurvedic Hospital | Authentic Ayurvedic Healing in Rajula, Gujarat",
  description:
    "Experience traditional Ayurvedic healing at Sahjanand Ayurvedic Hospital in Rajula, Gujarat. Specialized Panchakarma treatments, pain management, stress management, and rejuvenation therapy by expert Ayurvedic physicians.",
  keywords: [
    "Ayurvedic Hospital",
    "Rajula",
    "Gujarat",
    "Panchakarma",
    "Ayurvedic Treatment",
    "Sahjanand Hospital",
    "Holistic Health",
    "Traditional Medicine",
  ],
  authors: [{ name: "Sahjanand Ayurvedic Hospital" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Sahjanand Ayurvedic Hospital | Rajula, Gujarat",
    description:
      "Authentic Ayurvedic Healing — Traditional Panchakarma Treatments, Pain Management & Rejuvenation Therapy",
    type: "website",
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
        className={`${playfair.variable} ${lato.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
