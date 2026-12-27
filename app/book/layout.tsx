import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Book a Strategy Call — Bidyadhar Sahu (Bidya)',
  description:
    'Schedule a live video strategy or architecture call directly with Bidyadhar Sahu (Bidya), Full-Stack & Cloud Product Engineer in India.',
  alternates: { canonical: '/book' },
};

export default function BookLayout({ children }: { children: React.ReactNode }) {
  return children;
}
