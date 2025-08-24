import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"

export const metadata: Metadata = {
  title: 'Kulim Caturangga: Elevate Your Game',
  description: 'Master chess with AI-powered coaching and expert-led classes.',
  keywords: ['chess', 'chess classes', 'chess coach', 'AI chess', 'learn chess'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cal+Sans&family=Cinzel:wght@400..900&family=Crimson+Text:wght@400;700&family=DM+Sans:wght@400;500;700&family=DM+Serif+Text:ital,wght@0,400;1,400&family=EB+Garamond:wght@500&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Playfair+Display+SC:wght@400;700;900&family=Poppins:ital,wght@0,200;0,400;0,500;0,700;1,500&family=Roboto:wght@400;500;700&family=Radio+Canada+Big:wght@400;700&family=Young+Serif&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
