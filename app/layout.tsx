import type { Metadata } from 'next';
import { DM_Sans, JetBrains_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/react';
import { Toaster } from 'react-hot-toast';
import './globals.css';
import Navbar from './components/nav/Navbar';
import Footer from './components/Footer';
import SmoothScroll from './components/SmoothScroll';
import GrainyOrbs from './components/GrainyOrbs';
import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';
import PerimeterChrome from './components/PerimeterChrome';
import PageTransition from './components/PageTransition';
import EdgeGlass from './components/EdgeGlass';
import NewYearCelebration from './components/NewYearCelebration';
import { buildRootJsonLd, SEO_KEYWORDS, SITE_URL } from '@/lib/seo';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Bidyadhar Sahu (Bidya) — AI-Creative, Full-Stack & Cloud Engineer | India',
    template: '%s | Bidyadhar Sahu — bidyadhar.me',
  },
  description:
    'Official website of Bidyadhar Sahu (Bidya) — AI-Creative, Full-Stack, Cloud & Blockchain Product Engineer in Debagarh, Odisha, India. Builder of MiTow, Netrik Shop, Namaste Rides & NetrikXR.',
  keywords: SEO_KEYWORDS,
  authors: [{ name: 'Bidyadhar Sahu', url: SITE_URL }],
  creator: 'Bidyadhar Sahu',
  publisher: 'Bidyadhar Sahu',
  category: 'Technology',
  alternates: {
    canonical: '/',
    languages: {
      'en-IN': '/',
      en: '/',
    },
  },
  openGraph: {
    type: 'profile',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: 'Bidyadhar Sahu — bidyadhar.me',
    title: 'Bidyadhar Sahu (Bidya) — AI-Creative, Full-Stack & Cloud Engineer',
    description:
      'Official portfolio of Bidyadhar Sahu (Bidya) from Odisha, India — Cloud, Next.js, AI, Web3 & WebAR product engineering.',
    firstName: 'Bidyadhar',
    lastName: 'Sahu',
    username: 'bidyadharsahu',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Bidyadhar Sahu (Bidya) — AI-Creative, Full-Stack & Cloud Engineer in India',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bidyadhar Sahu (Bidya) — AI-Creative, Full-Stack & Cloud Engineer',
    description:
      'Official portfolio of Bidyadhar Sahu (Bidya) in India — MiTow, Netrik Shop, Namaste Rides & NetrikXR.',
    images: ['/og-image.png'],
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
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const rootJsonLd = buildRootJsonLd();

  return (
    <html
      lang="en-IN"
      className={`${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased selection:bg-[#f7b8cc] selection:text-[#14090e]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(rootJsonLd) }}
        />
        <SmoothScroll />
        <Preloader />
        <PageTransition />
        <GrainyOrbs />
        <CustomCursor />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#171219',
              color: '#faf7f8',
              border: '1px solid rgba(247, 184, 204, 0.28)',
              fontSize: '13px',
            },
          }}
        />
        <div className="relative z-10 min-h-screen flex flex-col">
          <Navbar />
          <EdgeGlass />
          <PerimeterChrome />
          <NewYearCelebration />
          <main className="flex-grow">{children}</main>
          <Footer />
        </div>
        {process.env.NEXT_PUBLIC_VERCEL_ENV && <Analytics />}
      </body>
    </html>
  );
}
