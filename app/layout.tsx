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
  title: 'Bidyadhar Sahu — AI-Creative & Full-Stack Product Engineer',
  description:
    'Bidyadhar Sahu — AI-Creative, Full-Stack, Cloud, Blockchain & WebAR engineer crafting interactive digital products from Debagarh, Odisha.',
  keywords: [
    'Bidyadhar Sahu',
    'Full-Stack Developer',
    'Cloud Architect',
    'Blockchain Developer',
    'WebAR',
    'Next.js',
    'AWS',
    'Portfolio',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased selection:bg-[#f7b8cc] selection:text-[#14090e]">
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
