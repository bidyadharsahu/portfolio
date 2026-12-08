export type ProjectCategory =
  | 'All'
  | 'Full-Stack'
  | 'Web3 & Blockchain'
  | 'AR & 3D'
  | 'Cloud & Systems'
  | 'Mobile';

export type ProjectVisualType =
  | 'towing'
  | 'mobility'
  | 'netrikshop'
  | 'webar'
  | 'qrmenu'
  | 'blockchain'
  | 'compression'
  | 'collab'
  | 'campus'
  | 'clinic'
  | 'tracker';

export interface ProjectItem {
  id: string;
  index: string;
  slug: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  role: string;
  headline: string;
  impactMetric: string;
  summary: string;
  highlights: string[];
  tech: string[];
  liveUrl?: string;
  embeddable?: boolean;
  githubUrl?: string;
  visualType: ProjectVisualType;
  aspectClass: 'portrait' | 'landscape' | 'wide' | 'square';
  featured: boolean;
}

export interface CapabilityItem {
  index: string;
  title: string;
  shortDesc: string;
  tools: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  brandKey: string;
  date: string;
  credentialUrl?: string;
  highlight: string;
}

export interface TimelineEntry {
  year: string;
  title: string;
  org: string;
  summary: string;
  tags: string[];
}

export interface MeetingSlot {
  time: string; // e.g. "10:00"
  label: string; // e.g. "10:00 AM IST"
  available: boolean;
}

export interface MeetingBookingPayload {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  meetingType: 'discovery' | 'architecture' | 'kickoff';
  durationMinutes: number;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm (IST)
  timezone: string;
  projectFocus: string[];
  budget?: string;
  timeline?: string;
  notes: string;
}

export interface MeetingBookingRecord extends MeetingBookingPayload {
  id: string;
  createdAt: string;
  googleCalendarUrl: string;
  meetUrl: string;
  whatsappUrl: string;
  status: 'confirmed';
}
