import type { Metadata } from "next";
import { Archivo_Black, DM_Sans } from "next/font/google";
import "./globals.css";

const archivo = Archivo_Black({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400"],
});

const dmsans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Anthony's Painting — Fresno's Top-Rated Custom Painters",
  description:
    "Anthony's Painting (A.A. Custom Painting). Full-service interior and exterior painting for residential and commercial projects across Fresno, CA. 5.0★ — simply amazing.",
  openGraph: {
    title: "Anthony's Painting — Fresno's Top-Rated Custom Painters",
    description:
      "Full-service interior and exterior painting in Fresno, CA. The crew is simply amazing — and they're the top choice in the area.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${dmsans.variable} antialiased`}>
      <body className="min-h-[100dvh] flex flex-col">{children}</body>
    </html>
  );
}
