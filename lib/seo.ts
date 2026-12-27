import { CERTIFICATIONS, PROFILE, PROJECTS } from './portfolio-data';
import type { ProjectItem } from './types';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || PROFILE.website || 'https://bidyadhar.me').replace(
  /\/$/,
  ''
);

export const SEO_KEYWORDS = [
  'Bidyadhar Sahu',
  'Bidyadhar',
  'Bidya',
  'Bidyadhar Sahu India',
  'Bidyadhar Sahu Odisha',
  'Bidyadhar Debagarh',
  'Bidyadhar.me',
  'Bidyadhar Sahu Portfolio',
  'Bidyadhar Sahu Developer',
  'Full-Stack Engineer India',
  'Cloud Architect India',
  'AWS Azure Oracle Developer Odisha',
  'MiTow Cloud Developer',
  'Netrik Shop Developer',
  'Namaste Rides Developer',
  'NetrikXR WebAR',
  'Next.js TypeScript Engineer',
  'Blockchain Solidity Chainlink Developer',
];

export function buildRootJsonLd() {
  const credentialUrls = CERTIFICATIONS.map((c) => c.credentialUrl).filter(Boolean) as string[];
  const sameAs = [
    PROFILE.socials.github,
    PROFILE.socials.linkedin,
    PROFILE.socials.medium,
    'https://mitow.in/',
    'https://netrikxr.com/',
    ...credentialUrls,
  ];

  const personId = `${SITE_URL}/#person`;
  const websiteId = `${SITE_URL}/#website`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: SITE_URL,
        name: 'Bidyadhar Sahu (Bidya) — AI-Creative & Full-Stack Product Engineer',
        alternateName: ['Bidya', 'Bidyadhar', 'Bidyadhar.me', 'Bidyadhar Sahu Portfolio'],
        description:
          'Official portfolio of Bidyadhar Sahu (Bidya) — AI-Creative, Full-Stack, Cloud, Web3 & WebAR product engineer from Debagarh, Odisha, India.',
        inLanguage: 'en-IN',
        publisher: { '@id': personId },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/#profilepage`,
        url: SITE_URL,
        name: 'Bidyadhar Sahu (Bidya) — Portfolio & Product Studio',
        isPartOf: { '@id': websiteId },
        mainEntity: { '@id': personId },
        inLanguage: 'en-IN',
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: 'Bidyadhar Sahu',
        alternateName: ['Bidya', 'Bidyadhar', 'bidyadharsahu'],
        givenName: 'Bidyadhar',
        familyName: 'Sahu',
        url: SITE_URL,
        mainEntityOfPage: SITE_URL,
        image: `${SITE_URL}/bidyadhar-portrait-bw.png`,
        email: `mailto:${PROFILE.email}`,
        telephone: PROFILE.phone,
        jobTitle: 'AI-Creative, Full-Stack & Cloud Product Engineer',
        description:
          'Bidyadhar Sahu (also known as Bidya) is an Indian software engineer, cloud architect, and full-stack product builder based in Debagarh, Odisha, India. Lead developer behind Netrik Shop, cloud developer for MiTow, and creator of Namaste Rides & NetrikXR.',
        nationality: {
          '@type': 'Country',
          name: 'India',
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Debagarh',
          addressRegion: 'Odisha',
          addressCountry: 'IN',
        },
        knowsAbout: [
          'Next.js',
          'React',
          'TypeScript',
          'Node.js',
          'Python',
          'AWS Cloud Architecture',
          'Microsoft Azure',
          'Oracle Cloud Infrastructure',
          'Generative AI',
          'Solidity',
          'Chainlink',
          'WebAR',
          'Three.js',
          'Supabase',
          'Cybersecurity',
        ],
        hasCredential: CERTIFICATIONS.map((c) => ({
          '@type': 'EducationalOccupationalCredential',
          name: c.title,
          recognizedBy: { '@type': 'Organization', name: c.issuer },
          ...(c.credentialUrl ? { url: c.credentialUrl } : {}),
        })),
        sameAs,
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/#projects`,
        name: 'Featured Projects by Bidyadhar Sahu',
        itemListElement: PROJECTS.slice(0, 6).map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: p.title,
          url: `${SITE_URL}/work/${p.slug}`,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Who is Bidyadhar Sahu (Bidya)?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Bidyadhar Sahu (often called Bidya) is an Indian AI-Creative, Full-Stack, Cloud, Web3, and WebAR product engineer from Debagarh, Odisha, India, verified across AWS, Microsoft Azure, Oracle Cloud, Google Cybersecurity, and ISC2.',
            },
          },
          {
            '@type': 'Question',
            name: 'What products has Bidyadhar Sahu built?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Bidyadhar Sahu engineered production platforms including MiTow (towing and roadside assistance cloud platform), Netrik Shop (multi-tenant AI Waiter hospitality OS), Namaste Rides, NetrikXR (zero-download WebAR), and Chainlink Carpool.',
            },
          },
          {
            '@type': 'Question',
            name: 'How can I contact or hire Bidyadhar Sahu in India or remotely?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: `You can book a live video strategy call directly at ${SITE_URL}/book, submit a project brief at ${SITE_URL}/contact, or email sahubdhar@gmail.com.`,
            },
          },
        ],
      },
    ],
  };
}

export function buildProjectJsonLd(project: ProjectItem) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_URL}/work/${project.slug}#work`,
        name: project.title,
        headline: project.headline,
        description: project.summary,
        applicationCategory: project.category,
        operatingSystem: 'Web, Cloud',
        url: `${SITE_URL}/work/${project.slug}`,
        ...(project.liveUrl ? { sameAs: [project.liveUrl] } : {}),
        author: {
          '@type': 'Person',
          '@id': `${SITE_URL}/#person`,
          name: 'Bidyadhar Sahu',
          alternateName: ['Bidya', 'Bidyadhar'],
          url: SITE_URL,
        },
        keywords: project.tech.join(', '),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Bidyadhar Sahu', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Work', item: `${SITE_URL}/work` },
          {
            '@type': 'ListItem',
            position: 3,
            name: project.title,
            item: `${SITE_URL}/work/${project.slug}`,
          },
        ],
      },
    ],
  };
}
