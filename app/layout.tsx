import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShubhAarambh | A Royal Wedding Invitation",
  description: "A beautiful beginning. A lifetime of togetherness. Join us as we celebrate love, family and forever.",
  applicationName: "ShubhAarambh",
  openGraph: {
    title: "ShubhAarambh | A Royal Wedding Invitation",
    description: "You are invited to celebrate a beautiful beginning.",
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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700&family=Great+Vibes&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
