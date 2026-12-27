import { CapabilityDemoType } from '@/components/CapabilityDemoVisual';

export interface StudioService {
  slug: string;
  num: string;
  title: string;
  shortTitle: string;
  tagline: string;
  intro: string;
  demoType: CapabilityDemoType;
  briefCategory: string;
  customerProblem: string;
  proposedSolution: string;
  businessBenefits: string[];
  deliverables: string[];
  problemsAddressed: string[];
  capabilities: string[];
  processSteps: { step: string; detail: string }[];
  relatedClientSlug?: string;
}

export const studioServices: StudioService[] = [
  {
    slug: 'business-websites',
    num: '01',
    title: 'Business Website Development',
    shortTitle: 'Business Websites',
    tagline: 'Fast, credible websites built to convert visitors into direct business enquiries.',
    intro:
      'Designed for growing businesses, clinics, and service providers that need a clear digital presence, mobile-first performance, and friction-free lead capture.',
    demoType: 'websites',
    briefCategory: 'Website Development',
    customerProblem:
      'Slow template websites and unclear page hierarchy cause potential customers to leave before understanding your services or contacting you.',
    proposedSolution:
      'Custom-engineered responsive websites built with Next.js or React, clean semantic structure, and direct WhatsApp & email enquiry integration.',
    businessBenefits: [
      'Credible brand presentation across desktop and mobile',
      'Fast page loads without bloated page-builder scripts',
      'Clear conversion paths to WhatsApp and enquiry forms',
    ],
    deliverables: [
      'Responsive multi-page website',
      'On-page SEO metadata & Open Graph setup',
      'WhatsApp & contact form integration',
      'Domain, SSL & cloud deployment',
    ],
    problemsAddressed: [
      'Slow page-builder websites losing mobile visitors before content loads',
      'Unclear service hierarchy that fails to convert visitors into enquiries',
      'Outdated layouts that do not reflect the quality of the business',
    ],
    capabilities: [
      'Custom responsive React / Next.js architecture',
      'Direct WhatsApp lead capture & enquiry routing',
      'Clean semantic HTML & on-page SEO metadata',
      'Domain, SSL, and edge cloud deployment setup',
    ],
    processSteps: [
      { step: '01 / Discover', detail: 'Align on pages, brand voice, and lead capture goals.' },
      { step: '02 / Design', detail: 'Craft mobile-first layout and visual hierarchy.' },
      { step: '03 / Develop', detail: 'Engineer responsive pages with clean accessibility.' },
      { step: '04 / Deploy', detail: 'Configure custom domain, SSL, and search metadata.' },
    ],
    relatedClientSlug: 'yuvas-petcare',
  },
  {
    slug: 'ecommerce-solutions',
    num: '02',
    title: 'E-Commerce Solutions',
    shortTitle: 'E-Commerce',
    tagline: 'Streamlined product storefronts engineered for mobile catalog browsing and order enquiries.',
    intro:
      'Tailored D2C product catalogues and online storefronts that make product discovery effortless on mobile devices.',
    demoType: 'websites',
    briefCategory: 'Website Development',
    customerProblem:
      'Generic e-commerce themes often feel cluttered on mobile and slow down product discovery for D2C and local brands.',
    proposedSolution:
      'Clean, fast-loading storefront interfaces with structured product categories, clear product cards, and WhatsApp or checkout-ready workflows.',
    businessBenefits: [
      'Frictionless mobile product browsing',
      'Clear product storytelling and brand alignment',
      'Direct order or enquiry initiation',
    ],
    deliverables: [
      'Responsive product catalogue & detail views',
      'Category filtering & search',
      'Mobile-optimized enquiry / order flow',
      'Edge cloud hosting setup',
    ],
    problemsAddressed: [
      'Cluttered mobile shopping experiences with slow image loads',
      'High friction between browsing a product and placing an enquiry',
    ],
    capabilities: [
      'Responsive product catalogue layout',
      'Optimized product imagery & metadata',
      'WhatsApp or API order routing',
    ],
    processSteps: [
      { step: '01 / Discover', detail: 'Structure product categories and catalogue attributes.' },
      { step: '02 / Design', detail: 'Design clean product cards and mobile navigation.' },
      { step: '03 / Develop', detail: 'Implement filtering, search, and enquiry flows.' },
      { step: '04 / Deploy', detail: 'Launch on fast edge hosting.' },
    ],
    relatedClientSlug: 'yuva-naturals',
  },
  {
    slug: 'school-college-management-systems',
    num: '03',
    title: 'School & College Management Systems',
    shortTitle: 'Institutional Systems',
    tagline: 'Digital attendance, logbooks, admissions portals, and academic record workflows.',
    intro:
      'Practical web platforms built for schools, colleges, and departments to digitize daily attendance, academic logbooks, and institutional communication.',
    demoType: 'software',
    briefCategory: 'Institutional Collaboration',
    customerProblem:
      'Paper registers and disconnected spreadsheets make attendance tracking, academic logbooks, and reporting slow and error-prone.',
    proposedSolution:
      'Role-scoped web portals for administrators, faculty, and students with structured data entry, attendance logs, and exportable reports.',
    businessBenefits: [
      'Accurate digital attendance and academic records',
      'Reduced administrative paperwork for faculty',
      'Role-based access protecting sensitive student data',
    ],
    deliverables: [
      'Role-based admin & faculty portals',
      'Attendance & logbook tracking modules',
      'Structured database & report exports',
      'Deployment & staff onboarding guide',
    ],
    problemsAddressed: [
      'Manual paper attendance and logbook registers',
      'Lack of centralized institutional reporting',
    ],
    capabilities: [
      'Role-based authentication & access control',
      'Attendance & logbook workflows',
      'Exportable academic summaries',
    ],
    processSteps: [
      { step: '01 / Discover', detail: 'Map institutional roles and academic workflows.' },
      { step: '02 / Design', detail: 'Design clean faculty and admin interfaces.' },
      { step: '03 / Develop', detail: 'Build database schemas and guarded routes.' },
      { step: '04 / Deploy', detail: 'Verify security and onboard staff.' },
    ],
  },
  {
    slug: 'custom-web-applications',
    num: '04',
    title: 'Custom Web Applications',
    shortTitle: 'Custom Web Apps',
    tagline: 'Tailored full-stack software engineered around your exact business workflows.',
    intro:
      'Built from scratch for teams outgrowing spreadsheets — featuring structured databases, REST APIs, and clean multi-role interfaces.',
    demoType: 'software',
    briefCategory: 'Custom Software',
    customerProblem:
      'Off-the-shelf tools force your team into rigid workflows, while spreadsheets break down as operations grow.',
    proposedSolution:
      'Purpose-built full-stack web applications with custom data models, API integrations, and role-based permissions.',
    businessBenefits: [
      'Software tailored to your exact operational rules',
      'Centralized data with fewer manual errors',
      'Full ownership of your custom codebase',
    ],
    deliverables: [
      'Custom frontend & backend architecture',
      'Database schema & REST API endpoints',
      'Authentication & role permissions',
      'Documentation & deployment setup',
    ],
    problemsAddressed: [
      'Operational tracking scattered across spreadsheets and manual registers',
      'Lack of role-based permissions between admins and staff',
    ],
    capabilities: [
      'Multi-role authentication & guarded dashboards',
      'REST APIs with schema validation',
      'PostgreSQL, MongoDB, or SQLite database modeling',
    ],
    processSteps: [
      { step: '01 / Discover', detail: 'Document user roles, permissions, and data entities.' },
      { step: '02 / Design', detail: 'Design API contracts and database schema.' },
      { step: '03 / Develop', detail: 'Implement UI, backend routes, and role guards.' },
      { step: '04 / Deploy', detail: 'Verify edge cases and deploy to cloud hosting.' },
    ],
  },
  {
    slug: 'admin-dashboards-crm',
    num: '05',
    title: 'Admin Dashboards & CRM Systems',
    shortTitle: 'Dashboards & CRM',
    tagline: 'Centralized lead pipelines, operational metrics, and internal management panels.',
    intro:
      'Give your team a single workspace to track customer enquiries, manage records, and monitor daily operations clearly.',
    demoType: 'booking',
    briefCategory: 'Custom Software',
    customerProblem:
      'Customer leads and operational updates get lost across chat threads, emails, and disconnected sheets.',
    proposedSolution:
      'Clean, fast admin dashboards and lightweight CRM systems with status pipelines, search, filtering, and exportable records.',
    businessBenefits: [
      'Clear visibility into active leads and tasks',
      'Faster team follow-ups with structured statuses',
      'Reduced operational bottlenecks',
    ],
    deliverables: [
      'Admin dashboard UI with filtering & search',
      'Lead / record management workflows',
      'Role-scoped access & CSV exports',
    ],
    problemsAddressed: [
      'Scattered customer enquiries across chat and email',
      'No centralized status tracking for team follow-ups',
    ],
    capabilities: [
      'Interactive data tables & status pipelines',
      'Search, filtering, and CSV/PDF export',
      'Secure admin authentication',
    ],
    processSteps: [
      { step: '01 / Discover', detail: 'Define pipeline stages and key metrics.' },
      { step: '02 / Design', detail: 'Design clean, high-readability dashboard views.' },
      { step: '03 / Develop', detail: 'Build API endpoints and interactive tables.' },
      { step: '04 / Deploy', detail: 'Deploy and configure team access.' },
    ],
  },
  {
    slug: 'ai-powered-applications',
    num: '06',
    title: 'AI-Powered Applications',
    shortTitle: 'AI Applications',
    tagline: 'Practical AI workflows, document assistants, and intelligent automation.',
    intro:
      'Integrate modern language models, document retrieval (RAG), and automated classification into real business and educational tools.',
    demoType: 'mvp',
    briefCategory: 'Custom Software',
    customerProblem:
      'Teams spend hours manually searching documents, summarizing records, or triaging repetitive queries.',
    proposedSolution:
      'Focused AI-assisted web applications using structured APIs, document indexing, and human-in-the-loop review workflows.',
    businessBenefits: [
      'Faster information retrieval from internal documents',
      'Automated summarization and triage workflows',
      'Practical integration with existing web apps',
    ],
    deliverables: [
      'AI workflow & prompt/retrieval architecture',
      'Web interface with streaming or structured output',
      'API rate-limiting & error handling',
    ],
    problemsAddressed: [
      'Manual document search and repetitive text processing',
      'Unstructured prototypes that lack clean UI and guardrails',
    ],
    capabilities: [
      'Document Q&A & retrieval workflows',
      'FastAPI / Node.js AI backend integration',
      'Clean, responsive user interface',
    ],
    processSteps: [
      { step: '01 / Discover', detail: 'Identify high-value automation use cases.' },
      { step: '02 / Design', detail: 'Design retrieval/prompt pipeline and UI.' },
      { step: '03 / Develop', detail: 'Implement backend APIs and frontend UX.' },
      { step: '04 / Deploy', detail: 'Test reliability and deploy securely.' },
    ],
  },
  {
    slug: 'website-redesign-optimization',
    num: '07',
    title: 'Website Redesign & Optimization',
    shortTitle: 'Redesign & Speed',
    tagline: 'Modernize outdated websites for better mobile UX, SEO, and page speed.',
    intro:
      'Transform slow, outdated websites into clean, accessible, high-performing digital experiences without losing your domain or search presence.',
    demoType: 'websites',
    briefCategory: 'Website Development',
    customerProblem:
      'Legacy websites with broken mobile layouts, dated visuals, and poor Core Web Vitals hurt brand credibility and search visibility.',
    proposedSolution:
      'Complete UI/UX refresh, semantic HTML cleanup, image/font optimization, and structured SEO metadata.',
    businessBenefits: [
      'Improved mobile usability and visual credibility',
      'Faster load times and cleaner SEO structure',
      'Preserved URLs and search engine continuity',
    ],
    deliverables: [
      'Modern responsive UI redesign',
      'Performance & bundle optimization',
      'SEO metadata, sitemap & Open Graph updates',
    ],
    problemsAddressed: [
      'Poor mobile responsiveness and layout shifts',
      'Slow asset loading and missing SEO metadata',
    ],
    capabilities: [
      'UI/UX modernization',
      'Next.js image & font optimization',
      'Technical SEO & accessibility fixes',
    ],
    processSteps: [
      { step: '01 / Discover', detail: 'Audit existing pages, speed, and SEO gaps.' },
      { step: '02 / Design', detail: 'Create a modern, cohesive visual system.' },
      { step: '03 / Develop', detail: 'Rebuild pages with clean, fast code.' },
      { step: '04 / Deploy', detail: 'Verify links, redirects, and live metrics.' },
    ],
  },
  {
    slug: 'maintenance-deployment-support',
    num: '08',
    title: 'Maintenance & Deployment Support',
    shortTitle: 'Support & Hosting',
    tagline: 'Reliable cloud deployment, domain/SSL setup, and ongoing technical updates.',
    intro:
      'Keep your production website or web application secure, updated, and running smoothly without managing servers yourself.',
    demoType: 'mvp',
    briefCategory: 'Other Enquiries',
    customerProblem:
      'Websites often break after launch due to expired SSL, misconfigured DNS, dependency drift, or lack of technical support.',
    proposedSolution:
      'Structured deployment management, routine dependency/content updates, and responsive technical support.',
    businessBenefits: [
      'Peace of mind with managed deployments and SSL',
      'Quick turnaround on content or feature updates',
      'Clean Git-based version control and backups',
    ],
    deliverables: [
      'Cloud hosting & DNS/SSL configuration',
      'Routine updates & bug fixes',
      'Uptime & build health checks',
    ],
    problemsAddressed: [
      'Unmaintained production builds and DNS/SSL issues',
      'Lack of a reliable technical partner after launch',
    ],
    capabilities: [
      'Vercel / cloud deployment pipelines',
      'Dependency & security maintenance',
      'Direct WhatsApp & email support',
    ],
    processSteps: [
      { step: '01 / Discover', detail: 'Review existing repository and hosting setup.' },
      { step: '02 / Design', detail: 'Plan stabilization and update checklist.' },
      { step: '03 / Develop', detail: 'Apply fixes, updates, and build checks.' },
      { step: '04 / Deploy', detail: 'Monitor production deployment.' },
    ],
  },
];

export function getServiceBySlug(slug: string): StudioService | undefined {
  return studioServices.find((s) => s.slug === slug);
}
