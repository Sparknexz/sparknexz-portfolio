export interface ClientProject {
  slug: string;
  index: string;
  name: string;
  domain: string;
  liveUrl: string;
  category: string;
  briefCategory: string;
  summary: string;
  overview: string;
  requirements: string[];
  implementedFeatures: string[];
  techStack: string[];
  gradient: string;
  desktopImage?: string;
  mobileImage?: string;
}

export const verifiedClientProjects: ClientProject[] = [
  {
    slug: 'yuvas-petcare',
    index: '01',
    name: "Yuva's Petcare",
    domain: 'yuvaspetcare.in',
    liveUrl: 'https://yuvaspetcare.in',
    category: 'Veterinary & Pet Care Platform',
    briefCategory: 'Business Service Website (Like Yuvas Pet Care)',
    summary:
      'Custom .IN domain veterinary & pet care web platform engineered with mobile-first navigation, service discovery, and direct appointment enquiries.',
    overview:
      "Built a clean, trustworthy digital storefront for Yuva's Petcare so pet parents can explore veterinary services, grooming packages, and initiate appointment enquiries effortlessly from mobile devices.",
    requirements: [
      'Establish a credible online presence on a custom .IN domain',
      'Present veterinary and grooming services clearly for mobile visitors',
      'Provide friction-free appointment enquiry routing',
    ],
    implementedFeatures: [
      'Custom .IN domain configuration and HTTPS deployment',
      'Mobile-first responsive layout and service navigation',
      'Direct appointment enquiry flow',
      'Local search-friendly semantic structure',
    ],
    techStack: ['React', 'Tailwind CSS', 'Responsive UI', 'Custom .IN Domain'],
    gradient: 'from-electric/25 via-navy to-void',
  },
  {
    slug: 'yuva-naturals',
    index: '02',
    name: 'Yuva Naturals',
    domain: 'yuvanaturals.vercel.app',
    liveUrl: 'https://yuvanaturals.vercel.app/',
    category: 'D2C Product & E-Commerce Storefront',
    briefCategory: 'D2C Product Storefront (Like Yuva Naturals)',
    summary:
      'Brand-focused natural product storefront hosted on Vercel Edge for rapid mobile catalog browsing and friction-free customer enquiries.',
    overview:
      'Engineered a fast-loading, brand-focused D2C product showcase for Yuva Naturals highlighting natural ingredients, clean product cards, and mobile customer conversion.',
    requirements: [
      'Showcase natural product offerings with clear visual hierarchy',
      'Deliver fast page loads for mobile shoppers on Vercel Edge',
      'Simplify customer enquiry and order initiation',
    ],
    implementedFeatures: [
      'Responsive product catalogue layout',
      'Vercel Edge cloud deployment',
      'Brand-aligned UI/UX and product cards',
      'Mobile-optimized customer conversion flow',
    ],
    techStack: ['React', 'Tailwind CSS', 'Vercel Edge', 'D2C Storefront UI'],
    gradient: 'from-success/20 via-navy to-void',
    desktopImage: '/images/work/yuvanaturals-desktop.png',
    mobileImage: '/images/work/yuvanaturals-mobile.png',
  },
];

export function getClientProjectBySlug(slug: string): ClientProject | undefined {
  return verifiedClientProjects.find((p) => p.slug === slug);
}
