import type {
  CapabilityItem,
  CertificationItem,
  ProjectItem,
  TimelineEntry,
} from './types';

export const PROFILE = {
  brandLeft: 'bidyadhar',
  brandRight: 'sahu',
  fullName: 'Bidyadhar Sahu',
  roleHeadline: 'Full-Stack, Cloud, Web3 & AR Engineer',
  subHeadline: 'One technical partner for web, cloud, blockchain, mobile & spatial builds.',
  email: 'sahubdhar@gmail.com',
  phone: '+91 72052 11669',
  phoneHref: 'tel:+917205211669',
  location: 'Berhampur, Odisha, India',
  timezone: 'Asia/Kolkata',
  established: 'EST — 2022',
  resumePath: '/BidyadharResume.pdf',
  website: 'https://bidyadharsahu.tech',
  socials: {
    github: 'https://github.com/bidyadharsahu',
    linkedin: 'https://in.linkedin.com/in/bidyadhar-sahu',
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'namaste-rides',
    index: '01',
    slug: 'namaste-rides',
    title: 'Namaste Rides',
    subtitle: 'Mobility & Ride-Hailing Platform',
    category: 'Full-Stack',
    year: '2025',
    role: 'Lead Full-Stack Architect',
    headline: 'Fair, driver-first ride-hailing built for 24/7 dispatch.',
    impactMetric: '3+ Cities Live',
    summary:
      'Engineered a transparent ride-hailing web platform with real-time ride matching, low driver commissions, corporate commute booking, airport transfers, and role-based dispatch.',
    highlights: [
      'Real-time rider-driver matching & live route state',
      'Driver-first low-commission payout architecture',
      'Corporate transport, airport pickups & event bookings',
      'Multi-role dashboards for riders, drivers & dispatch',
    ],
    tech: ['Next.js', 'React', 'Node.js', 'Tailwind CSS', 'REST API', 'Vercel'],
    liveUrl: 'https://namaste-ruby.vercel.app/',
    githubUrl: 'https://github.com/bidyadharsahu/namaste',
    visualType: 'mobility',
    aspectClass: 'portrait',
    featured: true,
  },
  {
    id: 'netrik-xr',
    index: '02',
    slug: 'netrikxr',
    title: 'NetrikXR',
    subtitle: 'Browser-Native Augmented Reality',
    category: 'AR & 3D',
    year: '2025',
    role: 'WebAR & 3D Engineer',
    headline: 'Zero-download augmented reality directly inside mobile browsers.',
    impactMetric: '0 App Installs',
    summary:
      'Built instant browser-based AR experiences for living photo frames, interactive video business cards, 3D restaurant menus, and spatial product previews without app store friction.',
    highlights: [
      'Instant camera-to-3D WebAR without native app downloads',
      'Interactive AR photo frames & animated business cards',
      '3D dish & retail product inspection in real-world scale',
      'Enterprise-ready custom marker & scene pipeline',
    ],
    tech: ['Next.js', 'WebAR', 'Three.js', 'A-Frame', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://web-ar-phi.vercel.app/',
    githubUrl: 'https://github.com/bidyadharsahu/webAR',
    visualType: 'webar',
    aspectClass: 'landscape',
    featured: true,
  },
  {
    id: 'qr-menu',
    index: '03',
    slug: 'qr-code-menu',
    title: 'QR Code Menu',
    subtitle: 'Contactless Hospitality SaaS',
    category: 'Cloud & Systems',
    year: '2025',
    role: 'Product & Cloud Developer',
    headline: 'Scan, customize, and dispatch restaurant orders in seconds.',
    impactMetric: 'Live Kitchen Sync',
    summary:
      'Designed an end-to-end contactless table ordering platform featuring dynamic QR mapping, instant menu customization, multi-language support, and a real-time kitchen admin screen.',
    highlights: [
      'Dynamic table QR routing with instant menu hydration',
      'Real-time Supabase order stream & kitchen display',
      'Multi-language menu switcher & dietary tags',
      'Staff admin controls for live item availability',
    ],
    tech: ['Next.js', 'Supabase', 'PWA', 'Tailwind CSS', 'QR API', 'Vercel'],
    liveUrl: 'https://qr-cod-shop.vercel.app/',
    githubUrl: 'https://github.com/bidyadharsahu/qr_cod_shop',
    visualType: 'qrmenu',
    aspectClass: 'wide',
    featured: true,
  },
  {
    id: 'chainlink-carpool',
    index: '04',
    slug: 'chainlink-carpool-dapp',
    title: 'Chainlink Carpool',
    subtitle: 'Decentralized Mobility Protocol',
    category: 'Web3 & Blockchain',
    year: '2024',
    role: 'Smart Contract & DApp Engineer',
    headline: 'Trustless peer-to-peer ride escrow verified by Chainlink oracles.',
    impactMetric: 'On-Chain Escrow',
    summary:
      'Built a decentralized carpooling DApp combining Solidity smart contracts, Chainlink oracle verification, MetaMask wallet auth, and automated fare settlement.',
    highlights: [
      'Solidity ride-escrow contracts with automated payouts',
      'Chainlink oracle feeds for off-chain trip verification',
      'MetaMask wallet authentication & transaction signing',
      'Hybrid MongoDB + Node.js indexer for fast trip lookup',
    ],
    tech: ['Solidity', 'Chainlink', 'React', 'Node.js', 'Remix', 'MongoDB'],
    githubUrl: 'https://github.com/bidyadharsahu/carpooling-using-chainlink',
    visualType: 'blockchain',
    aspectClass: 'square',
    featured: true,
  },
  {
    id: 'secure-zip',
    index: '05',
    slug: 'secure-zip',
    title: 'SecureZip',
    subtitle: 'Lossless Compression & Cloud Vault',
    category: 'Cloud & Systems',
    year: '2024',
    role: 'Full-Stack Systems Developer',
    headline: 'Shrinking heavy PDFs up to 40% before encrypted cloud storage.',
    impactMetric: '-40% File Size',
    summary:
      'Implemented Huffman encoding and Run-Length Encoding pipelines in TypeScript & React paired with Supabase storage so teams compress, store, and retrieve PDFs effortlessly.',
    highlights: [
      'Huffman + RLE compression reducing PDF size by up to 40%',
      'Secure Supabase cloud bucket persistence & retrieval',
      'Zero-loss document fidelity verification',
    ],
    tech: ['React', 'Next.js', 'TypeScript', 'Supabase', 'Vercel'],
    githubUrl: 'https://github.com/bidyadharsahu/file_compression',
    visualType: 'compression',
    aspectClass: 'portrait',
    featured: true,
  },
  {
    id: 'sih-collab',
    index: '06',
    slug: 'student-collaboration-hub',
    title: 'UniCollab SIH',
    subtitle: 'Smart India Hackathon Platform',
    category: 'Full-Stack',
    year: '2024',
    role: 'Systems & Cloud Builder',
    headline: 'Inter-university project network with AI chat & plagiarism guard.',
    impactMetric: 'SIH Finalist Build',
    summary:
      'Built for Smart India Hackathon to connect student teams across universities with shared repositories, real-time AI communication, and Python-backed plagiarism detection.',
    highlights: [
      'Cross-campus project discovery & peer review feeds',
      'Integrated real-time AI assistant framework',
      'NumPy/Python similarity & plagiarism check pipeline',
    ],
    tech: ['AWS', 'React', 'Java', 'Python', 'NumPy', 'Firebase', 'MySQL'],
    visualType: 'collab',
    aspectClass: 'landscape',
    featured: false,
  },
  {
    id: 'campus-connect',
    index: '07',
    slug: 'campus-connect',
    title: 'Campus Connect',
    subtitle: 'Academic Operations Suite',
    category: 'Full-Stack',
    year: '2024',
    role: 'Full-Stack Developer',
    headline: 'Timetables, SGPA/CGPA calculators, and exam alerts in one place.',
    impactMetric: 'Real-Time Alerts',
    summary:
      'Centralized university portal streamlining SGPA/CGPA computation, faculty directories, dynamic class schedules, and instant admin exam-routine notifications.',
    highlights: [
      'Instant SGPA / CGPA simulator & grade breakdown',
      'Real-time admin timetable & exam alerts via Supabase',
      'Searchable faculty directory & office hour sync',
    ],
    tech: ['React', 'Supabase', 'Tailwind CSS', 'Vercel'],
    visualType: 'campus',
    aspectClass: 'wide',
    featured: false,
  },
  {
    id: 'my-mobile-clinic',
    index: '08',
    slug: 'my-mobile-clinic',
    title: 'MyMobileClinic',
    subtitle: 'Telehealth & Rx Android Platform',
    category: 'Mobile',
    year: '2023',
    role: 'Android & Cloud Engineer',
    headline: 'Direct doctor video/text consults with digital prescriptions.',
    impactMetric: 'Android + AWS',
    summary:
      'Mobile healthcare platform connecting patients to physicians via real-time text and video chat, digital Rx tracking, and cloud-backed pharmacy readiness.',
    highlights: [
      'Real-time patient-doctor chat & video consultations',
      'Digital prescription & medicine lookup archive',
      'Firebase & AWS backend for medical records',
    ],
    tech: ['Android', 'Java', 'Firebase', 'AWS'],
    visualType: 'clinic',
    aspectClass: 'square',
    featured: false,
  },
  {
    id: 'task-tracker',
    index: '09',
    slug: 'task-tracker',
    title: 'Sprint Tracker',
    subtitle: 'Deadline Productivity App',
    category: 'Full-Stack',
    year: '2024',
    role: 'Frontend & DB Developer',
    headline: 'Fast, distraction-free task execution with live deadline sync.',
    impactMetric: 'Real-Time Sync',
    summary:
      'Minimal task workspace featuring persistent Supabase state, due-date priority tracking, and real-time updates across devices.',
    highlights: [
      'Real-time Supabase task mutations',
      'Smart deadline reminders & clean keyboard workflow',
    ],
    tech: ['TypeScript', 'React', 'Supabase', 'Vercel'],
    githubUrl: 'https://github.com/bidyadharsahu/Tracker',
    visualType: 'tracker',
    aspectClass: 'landscape',
    featured: false,
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    index: '01',
    title: 'Full-Stack Web',
    shortDesc: 'High-speed Next.js, React, and TypeScript apps shipped end-to-end.',
    tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    index: '02',
    title: 'Cloud Architecture',
    shortDesc: 'Serverless AWS, Azure, and Oracle Cloud backends built to scale.',
    tools: ['AWS Lambda', 'DynamoDB', 'Azure', 'Oracle Cloud'],
  },
  {
    index: '03',
    title: 'Blockchain & Web3',
    shortDesc: 'Audited Solidity contracts, Chainlink oracles, and wallet flows.',
    tools: ['Solidity', 'Chainlink', 'Hardhat', 'ethers.js'],
  },
  {
    index: '04',
    title: 'WebAR & 3D Motion',
    shortDesc: 'No-app augmented reality and interactive Three.js browser scenes.',
    tools: ['Three.js', 'WebAR', 'A-Frame', 'Framer Motion'],
  },
  {
    index: '05',
    title: 'AI & Automation',
    shortDesc: 'GenAI workflows, intelligent assistants, and Python pipelines.',
    tools: ['OCI GenAI', 'Python', 'Node.js', 'REST / GraphQL'],
  },
  {
    index: '06',
    title: 'Mobile Products',
    shortDesc: 'Native Android & cross-platform Flutter apps tied to live clouds.',
    tools: ['Flutter', 'Android', 'Java', 'Firebase'],
  },
  {
    index: '07',
    title: 'Databases & Realtime',
    shortDesc: 'Low-latency relational, document, and live websocket data layers.',
    tools: ['Supabase', 'PostgreSQL', 'MongoDB', 'MySQL'],
  },
  {
    index: '08',
    title: 'Security & DevOps',
    shortDesc: 'Cybersecurity-first deployments, CI/CD, and container orchestration.',
    tools: ['Docker', 'Vercel', 'Git', 'Cybersecurity'],
  },
];

export const TECH_MARQUEE_ROW_1 = [
  { name: 'Next.js', key: 'nextjs' },
  { name: 'React', key: 'react' },
  { name: 'TypeScript', key: 'typescript' },
  { name: 'AWS', key: 'aws' },
  { name: 'Solidity', key: 'solidity' },
  { name: 'Chainlink', key: 'chainlink' },
  { name: 'Three.js', key: 'threejs' },
  { name: 'Supabase', key: 'supabase' },
  { name: 'Node.js', key: 'nodejs' },
  { name: 'Python', key: 'python' },
];

export const TECH_MARQUEE_ROW_2 = [
  { name: 'Oracle Cloud', key: 'oracle' },
  { name: 'Microsoft Azure', key: 'azure' },
  { name: 'Google Cloud', key: 'google' },
  { name: 'Docker', key: 'docker' },
  { name: 'PostgreSQL', key: 'postgresql' },
  { name: 'MongoDB', key: 'mongodb' },
  { name: 'Flutter', key: 'flutter' },
  { name: 'Tailwind CSS', key: 'tailwind' },
  { name: 'Firebase', key: 'firebase' },
  { name: 'Vercel', key: 'vercel' },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'oci-genai',
    title: 'OCI 2024 Generative AI Professional',
    issuer: 'Oracle',
    brandKey: 'oracle',
    date: 'Jul 2024',
    highlight: '1Z0-1127-24',
    credentialUrl:
      'https://catalog-education.oracle.com/pls/certview/sharebadge?id=0FA59798687C2DE24DC51E776918211D9AB3C65D77EF293FA511CA35DFE00096',
  },
  {
    id: 'azure-az900',
    title: 'Microsoft Certified: Azure Fundamentals',
    issuer: 'Microsoft',
    brandKey: 'azure',
    date: 'Jun 2023',
    highlight: 'AZ-900',
    credentialUrl:
      'https://learn.microsoft.com/api/credentials/share/en-us/BidyadharSahu-6552/A04FB4EA8366C29B',
  },
  {
    id: 'google-cyber',
    title: 'Google Cybersecurity Specialization',
    issuer: 'Google',
    brandKey: 'google',
    date: 'Apr 2024',
    highlight: 'Security Ops',
    credentialUrl:
      'https://www.coursera.org/account/accomplishments/specialization/G4LJ92QBJ3MG',
  },
  {
    id: 'isc2',
    title: 'ISC2 Certified Candidate',
    issuer: 'ISC2',
    brandKey: 'isc2',
    date: 'Sep 2025',
    highlight: 'InfoSec',
    credentialUrl:
      'https://www.credly.com/badges/148f9a55-872d-4954-978e-52625aae8f05/linked_in_profile',
  },
  {
    id: 'oci-foundations',
    title: 'Oracle Cloud Infrastructure Foundations',
    issuer: 'Oracle',
    brandKey: 'oracle',
    date: 'Feb 2024',
    highlight: 'Cloud Core',
    credentialUrl:
      'https://catalog-education.oracle.com/pls/certview/sharebadge?id=D84576430B24DA7FB48104E8E3BE442C279F08E87CC1F167711561D01654B486',
  },
  {
    id: 'aws-cloudops',
    title: 'AWS Educate: Cloud Ops, Compute & Storage',
    issuer: 'Amazon Web Services',
    brandKey: 'aws',
    date: 'Apr 2023',
    highlight: '3 Badges',
    credentialUrl:
      'https://www.credly.com/badges/47c2f896-e091-485e-8ecf-4deb05ecf079/linked_in_profile',
  },
  {
    id: 'google-analytics',
    title: 'Google Analytics Certification',
    issuer: 'Google',
    brandKey: 'google',
    date: 'Jul 2023',
    highlight: 'Growth Data',
    credentialUrl:
      'https://skillshop.credential.net/923d473a-4122-4d49-887a-6179f76cd5b9',
  },
  {
    id: 'chainlink-bootcamp',
    title: 'Chainlink Bootcamp 2024',
    issuer: 'Chainlink',
    brandKey: 'chainlink',
    date: '2024',
    highlight: 'Smart Contracts',
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    year: '2025 — 2026',
    title: 'Independent Product & Cloud Engineer',
    org: 'Bidyadhar.tech',
    summary:
      'Partnering directly with founders and businesses to design, engineer, and launch full-stack web apps, WebAR experiences, and scalable cloud systems.',
    tags: ['Next.js', 'AWS', 'WebAR', 'Supabase'],
  },
  {
    year: '2024',
    title: 'Blockchain & Full-Stack Freelancer',
    org: 'Client & Open Builds',
    summary:
      'Shipped Chainlink oracle DApps, contactless hospitality SaaS, and automated file compression engines with clean end-to-end ownership.',
    tags: ['Solidity', 'Chainlink', 'TypeScript', 'Node.js'],
  },
  {
    year: '2022 — 2026',
    title: 'Technical Lead — NIST Cloud Computing Club',
    org: 'NIST University, Berhampur',
    summary:
      'B.Tech Computer Science & Engineering. Co-organized 10+ campus cloud workshops, mentored peers, and solved 300+ competitive coding problems across CodeChef & LeetCode.',
    tags: ['B.Tech CSE', 'Cloud Lead', '300+ DSA', 'SIH'],
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Scope & Architect',
    desc: 'One focused call to lock specs, stack, and a fixed shipping timeline — zero agency layers.',
  },
  {
    step: '02',
    title: 'Design, Motion & Build',
    desc: 'Rapid weekly builds combining custom UI, smooth motion, clean APIs, cloud, or smart contracts.',
  },
  {
    step: '03',
    title: 'Launch & Handover',
    desc: 'Production deployment on AWS or Vercel, full source ownership, and ongoing tech support.',
  },
];

export const STACK_MATRIX = [
  {
    category: 'Frontend & Motion',
    items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Three.js'],
  },
  {
    category: 'Backend & APIs',
    items: ['Node.js', 'Python', 'Java', 'REST APIs', 'GraphQL', 'Webhooks'],
  },
  {
    category: 'Cloud & Security',
    items: ['AWS Lambda', 'DynamoDB', 'Amplify', 'Microsoft Azure', 'Oracle Cloud', 'Docker'],
  },
  {
    category: 'Web3 & Spatial',
    items: ['Solidity', 'Chainlink', 'Hardhat', 'ethers.js', 'WebAR', 'A-Frame'],
  },
  {
    category: 'Data & Mobile',
    items: ['Supabase', 'PostgreSQL', 'MongoDB', 'MySQL', 'Flutter', 'Android'],
  },
  {
    category: 'Shipping & Tooling',
    items: ['Vercel', 'Git', 'GitHub', 'Firebase', 'Postman', 'Figma'],
  },
];
