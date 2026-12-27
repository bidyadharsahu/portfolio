import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Work & Projects — Bidyadhar Sahu (Bidya) | MiTow, Netrik Shop, Namaste Rides',
  description:
    'Explore shipped full-stack, cloud, Web3 & WebAR projects by Bidyadhar Sahu (Bidya): MiTow, Netrik Shop, Namaste Rides, NetrikXR, and Chainlink Carpool.',
  alternates: { canonical: '/work' },
};

export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return children;
}
