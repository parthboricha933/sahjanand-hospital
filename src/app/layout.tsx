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
  title: "Sahjanand Multi-Speciality Hospital | Gynecology, Orthopedics & Ayurveda — Rajula, Gujarat",
  description:
    "Sahjanand Multi-Speciality Hospital in Rajula, Gujarat offers expert Gynecology & Obstetrics, Orthopedics & Bone Care, and authentic Ayurvedic treatments under one roof. 24/7 emergency, modern facilities, experienced doctors.",
  keywords: [
    "Multi-Speciality Hospital",
    "Gynecology",
    "Obstetrics",
    "Orthopedics",
    "Ayurveda",
    "Rajula",
    "Gujarat",
    "Sahjanand Hospital",
    "Maternity Hospital",
    "Bone & Joint Care",
    "Panchakarma",
    "Pregnancy Care",
    "Joint Replacement",
  ],
  authors: [{ name: "Sahjanand Multi-Speciality Hospital" }],
  icons: {
    icon: "/logo.png",
  },
  openGraph: {
    title: "Sahjanand Multi-Speciality Hospital | Rajula, Gujarat",
    description:
      "Expert Gynecology & Obstetrics, Orthopedics & Ayurveda — Comprehensive Healthcare Under One Roof",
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
