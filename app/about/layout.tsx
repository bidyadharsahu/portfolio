import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Bidyadhar Sahu (Bidya) — Cloud, AI & Full-Stack Engineer in India',
  description:
    'Learn about Bidyadhar Sahu (Bidya) from Debagarh, Odisha, India — certified across AWS, Microsoft Azure, Oracle Cloud GenAI, Google Cybersecurity & ISC2.',
  alternates: { canonical: '/about' },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
