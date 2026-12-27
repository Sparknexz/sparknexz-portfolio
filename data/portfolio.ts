export type ProjectClassification =
  | 'Completed Client Project'
  | 'Internal Product'
  | 'Institutional System'
  | 'Demonstration Concept';

export interface PortfolioItem {
  slug: string;
  name: string;
  classification: ProjectClassification;
  sector: string;
  summary: string;
  overview: string;
  techStack: string[];
  deliverables: string[];
  liveUrl?: string;
  domainLabel?: string;
  desktopImage?: string;
  mobileImage?: string;
  featuredOnHome: boolean;
}

export const portfolioItems: PortfolioItem[] = [
  {
    slug: 'sparknexz-skillquest',
    name: 'SparkNexz SkillQuest',
    classification: 'Internal Product',
    sector: 'Interactive EdTech Platform',
    summary:
      'Gamified technical learning platform built by SparkNexz for structured coding practice, interactive tasks, and skill progression.',
    overview:
      'SkillQuest is SparkNexz’s dedicated learning platform designed to help college students and aspiring developers master core web technologies through hands-on coding challenges and structured roadmaps.',
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    deliverables: [
      'Interactive coding tracks & structured modules',
      'Gamified progress & challenge flow',
      'Responsive student learning interface',
    ],
    liveUrl: process.env.NEXT_PUBLIC_SKILLQUEST_URL || 'https://sparknexz-skillquest.vercel.app/',
    domainLabel: 'sparknexz-skillquest.vercel.app',
    featuredOnHome: true,
  },
  {
    slug: 'ssm-digital-attendance-logbook',
    name: 'SSM Digital Attendance & Logbook',
    classification: 'Institutional System',
    sector: 'Academic Operations',
    summary:
      'Digital attendance tracking and structured academic logbook workflow built for institutional record-keeping.',
    overview:
      'Designed to replace paper-based attendance registers and manual logbooks with a structured digital workflow, role-scoped access, and clean reporting.',
    techStack: ['React', 'Node.js', 'Structured Database', 'Role-Based Access'],
    deliverables: [
      'Digital attendance & logbook entry system',
      'Role-scoped administrative workflows',
      'Structured academic record export',
    ],
    featuredOnHome: true,
  },
  {
    slug: 'yuvas-petcare',
    name: "Yuva's Petcare",
    classification: 'Completed Client Project',
    sector: 'Veterinary & Pet Care',
    summary:
      'Custom .IN domain veterinary and pet care web platform engineered with mobile-first navigation and direct appointment enquiries.',
    overview:
      "Built a clean, trustworthy digital storefront for Yuva's Petcare so pet parents can explore veterinary services, grooming packages, and initiate appointment enquiries effortlessly from mobile devices.",
    techStack: ['React', 'Tailwind CSS', 'Responsive UI', 'Custom .IN Domain'],
    deliverables: [
      'Custom .IN domain & HTTPS deployment',
      'Mobile-first service discovery layout',
      'Direct appointment enquiry routing',
    ],
    liveUrl: 'https://yuvaspetcare.in',
    domainLabel: 'yuvaspetcare.in',
    featuredOnHome: true,
  },
  {
    slug: 'yuva-naturals',
    name: 'Yuva Naturals',
    classification: 'Completed Client Project',
    sector: 'D2C Product Storefront',
    summary:
      'Brand-focused natural product storefront hosted on Vercel Edge for fast mobile catalog browsing and customer enquiries.',
    overview:
      'Engineered a fast-loading D2C product showcase for Yuva Naturals highlighting natural ingredients, clean product cards, and mobile customer conversion.',
    techStack: ['React', 'Tailwind CSS', 'Vercel Edge', 'Storefront UI'],
    deliverables: [
      'Responsive product catalogue layout',
      'Vercel Edge cloud deployment',
      'Mobile-optimized customer enquiry flow',
    ],
    liveUrl: 'https://yuvanaturals.vercel.app/',
    domainLabel: 'yuvanaturals.vercel.app',
    desktopImage: '/images/work/yuvanaturals-desktop.png',
    mobileImage: '/images/work/yuvanaturals-mobile.png',
    featuredOnHome: true,
  },
  {
    slug: 'techbes',
    name: 'Techbes',
    classification: 'Completed Client Project',
    sector: 'Technology & Digital Presence',
    summary:
      'Modern web platform crafted for clean service presentation, fast page loads, and clear business enquiry pathways.',
    overview:
      'Developed a focused web presence for Techbes with structured service sections, responsive mobile ergonomics, and direct contact integration.',
    techStack: ['React', 'Tailwind CSS', 'Responsive Design', 'SEO Metadata'],
    deliverables: [
      'Structured service architecture',
      'Responsive desktop & mobile UI',
      'Lead capture integration',
    ],
    featuredOnHome: true,
  },
  {
    slug: 'sg-international-public-school',
    name: 'SG International Public School',
    classification: 'Demonstration Concept',
    sector: 'Educational Institution Concept',
    summary:
      'Institutional school website concept showcasing admissions information, academic programmes, notices, and parent enquiry flows.',
    overview:
      'A demonstration concept illustrating how SparkNexz structures modern school websites with clear admissions pathways, campus highlights, and accessible mobile navigation.',
    techStack: ['Next.js', 'Tailwind CSS', 'Accessible UI'],
    deliverables: [
      'Admissions & academic programme architecture',
      'Mobile-friendly parent enquiry flow',
      'Clean institutional typography',
    ],
    featuredOnHome: true,
  },
  {
    slug: 'b-smart-interiors',
    name: 'B Smart Interiors',
    classification: 'Demonstration Concept',
    sector: 'Interior & Architecture Showcase',
    summary:
      'Visual portfolio concept for interior design studios featuring project galleries, service tiers, and consultation booking.',
    overview:
      'A demonstration concept designed for interior and architectural firms to present residential and commercial work with high visual clarity and consultation lead capture.',
    techStack: ['Next.js', 'Tailwind CSS', 'Responsive Gallery'],
    deliverables: [
      'Visual project showcase layout',
      'Consultation enquiry workflow',
      'Mobile-responsive image presentation',
    ],
    featuredOnHome: false,
  },
  {
    slug: 'nivorah-labels',
    name: 'Nivorah Labels',
    classification: 'Demonstration Concept',
    sector: 'Apparel & Brand Storefront',
    summary:
      'Contemporary apparel and label storefront concept focused on clean lookbook presentation and WhatsApp order enquiries.',
    overview:
      'A demonstration concept tailored for boutique fashion and apparel labels looking for an editorial storefront without heavy e-commerce bloat.',
    techStack: ['React', 'Tailwind CSS', 'Lookbook UI'],
    deliverables: [
      'Editorial collection showcase',
      'Direct WhatsApp product enquiry flow',
      'Fast mobile browsing experience',
    ],
    featuredOnHome: false,
  },
];

export function getPortfolioBySlug(slug: string): PortfolioItem | undefined {
  return portfolioItems.find((item) => item.slug === slug);
}
