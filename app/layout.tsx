import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rushikesh & Sakshi — Royal Wedding Invitation",
  description: "We kindly request you to attend the auspicious wedding ceremony of Rushikesh Wable and Sakshi Mandhare on Monday, 28 December 2026 at Bharati Mangal Karyalay, Wai.",
  applicationName: "ShubhAarambh",
  openGraph: {
    title: "Rushikesh & Sakshi — Royal Wedding Invitation",
    description: "Celebrating the union of Rushikesh Wable & Sakshi Mandhare on Monday, 28 December 2026.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#3a101b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="mr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=DM+Sans:wght@400;500;600;700&family=Great+Vibes&family=Noto+Serif+Devanagari:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
