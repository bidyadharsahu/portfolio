import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Bidyadhar Sahu (Bidya) — Start a Project Brief',
  description:
    'Send a 60-second project brief or reach Bidyadhar Sahu (Bidya) directly at sahubdhar@gmail.com for full-stack web, AWS cloud, Web3, or WebAR builds.',
  alternates: { canonical: '/contact' },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
