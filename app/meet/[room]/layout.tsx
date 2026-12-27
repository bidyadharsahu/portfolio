import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Live Call Room',
  robots: {
    index: false,
    follow: false,
  },
};

export default function MeetRoomLayout({ children }: { children: React.ReactNode }) {
  return children;
}
