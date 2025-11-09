import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { cn } from '@/lib/utils';
import { Analytics } from '@vercel/analytics/react';

const meta = {
  title: 'Alexis Valdez - AI Portfolio',
  description: "An AI developer's portfolio to showcase skills, experience, and projects in AI solutions, RAG, and automation.",
  keywords: "AI developer, portfolio, Alexis Valdez, AI solutions, RAG, automation, Next.js, React, machine learning",
  url: "https://aifolio.example.com", 
  image: "https://storage.googleapis.com/aif-stg-build-service-images/public/project_ck2mg2b05001d3b6ccvj27c1p_user_ck2mg2b05001e3b6c3jfs3z8z/ck95o8bb500053b67o8p0f50x.png"
};

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  keywords: meta.keywords,
  openGraph: {
    title: meta.title,
    description: meta.description,
    url: meta.url,
    siteName: meta.title,
    images: [{ url: meta.image, width: 800, height: 600 }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: meta.title,
    description: meta.description,
    images: [meta.image],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: meta.url,
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body className={cn('font-body antialiased bg-background')}>
        {children}
        <Toaster />
        <Analytics />
      </body>
    </html>
  );
}
