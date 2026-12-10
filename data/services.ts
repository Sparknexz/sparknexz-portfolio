import { CapabilityDemoType } from '@/components/CapabilityDemoVisual';

export interface StudioService {
  slug: string;
  num: string;
  title: string;
  shortTitle: string;
  tagline: string;
  intro: string;
  demoType: CapabilityDemoType;
  startingPrice: string;
  deliveryWindow: string;
  briefCategory: string;
  problemsAddressed: string[];
  capabilities: string[];
  processSteps: { step: string; detail: string }[];
  relatedClientSlug?: string;
}

export const studioServices: StudioService[] = [
  {
    slug: 'business-websites',
    num: '01',
    title: 'Business Websites & E-commerce',
    shortTitle: 'Websites & Storefronts',
    tagline: 'Fast, conversion-focused websites and D2C storefronts engineered without bloated templates.',
    intro:
      'Designed for growing businesses, clinics, D2C brands, and service providers that need a credible digital presence, sub-second mobile browsing, and direct WhatsApp lead capture.',
    demoType: 'websites',
    startingPrice: '₹15,000+',
    deliveryWindow: '7–10 Days',
    briefCategory: 'Starter Business Website (₹15,000+)',
    problemsAddressed: [
      'Slow page-builder websites losing mobile visitors before content loads',
      'Unclear service hierarchy that fails to convert visitors into WhatsApp or form enquiries',
      'Outdated layouts that do not reflect the quality of the business',
    ],
    capabilities: [
      'Custom responsive React / Next.js architecture',
      'Direct WhatsApp lead capture & enquiry routing',
      'Clean semantic HTML & on-page SEO metadata',
      'Domain, SSL, and edge cloud deployment setup',
    ],
    processSteps: [
      { step: '01 / Audit & Scope', detail: 'Align on pages, brand voice, and lead capture goals.' },
      { step: '02 / Interface Design', detail: 'Craft mobile-first layout and visual hierarchy.' },
      { step: '03 / Frontend Build', detail: 'Engineer responsive pages with clean accessibility.' },
      { step: '04 / Launch & SEO', detail: 'Configure custom domain, SSL, and search metadata.' },
    ],
    relatedClientSlug: 'yuva-naturals',
  },
  {
    slug: 'custom-web-applications',
    num: '02',
    title: 'Custom Web Applications',
    shortTitle: 'Custom Software',
    tagline: 'Tailored web portals, multi-role dashboards, and internal workflow automation.',
    intro:
      'Built from scratch for teams outgrowing disconnected spreadsheets and informal chat threads — featuring role-based authentication, REST APIs, and structured databases.',
    demoType: 'software',
    startingPrice: '₹35,000+',
    deliveryWindow: '14–21 Days',
    briefCategory: 'Custom Web Application (₹35,000+)',
    problemsAddressed: [
      'Operational tracking scattered across spreadsheets and manual registers',
      'Lack of role-based permissions between admins, staff, and customers',
      'No centralized audit trail or exportable reporting',
    ],
    capabilities: [
      'Multi-role authentication & guarded dashboards',
      'REST / Route APIs with schema validation',
      'PostgreSQL, MongoDB, or SQLite database modeling',
      'Automated notifications & CSV/PDF reporting',
    ],
    processSteps: [
      { step: '01 / Workflow Mapping', detail: 'Document user roles, permissions, and data entities.' },
      { step: '02 / System Architecture', detail: 'Design API contracts and database schema.' },
      { step: '03 / Full-Stack Build', detail: 'Implement UI, backend routes, and role guards.' },
      { step: '04 / QA & Handover', detail: 'Verify edge cases and deploy to cloud hosting.' },
    ],
  },
  {
    slug: 'booking-management-systems',
    num: '03',
    title: 'Booking & Management Systems',
    shortTitle: 'Booking Systems',
    tagline: 'Self-service scheduling with real-time slot locking and automated WhatsApp reminders.',
    intro:
      'Streamlined reservation and appointment platforms for clinics, consultants, and service centers — eliminating manual phone coordination and double-bookings.',
    demoType: 'booking',
    startingPrice: '₹35,000+',
    deliveryWindow: '10–14 Days',
    briefCategory: 'Custom Web Application (₹35,000+)',
    problemsAddressed: [
      'High reception call volume for routine slot availability checks',
      'Double-bookings caused by manual calendar updates',
      'Missed appointments without timely customer reminders',
    ],
    capabilities: [
      'Mobile-first 3-step slot selection flow',
      'Real-time slot locking & schedule buffer rules',
      'Automated WhatsApp confirmation & reminder triggers',
      'Admin queue & rescheduling dashboard',
    ],
    processSteps: [
      { step: '01 / Schedule Rules', detail: 'Define consultation intervals, buffers, and staff slots.' },
      { step: '02 / Booking Flow UX', detail: 'Minimize taps required for mobile booking.' },
      { step: '03 / API & Notifications', detail: 'Wire slot locking and WhatsApp triggers.' },
      { step: '04 / Live Rollout', detail: 'Test concurrency and deploy to production.' },
    ],
    relatedClientSlug: 'yuvas-petcare',
  },
  {
    slug: 'startup-mvp-development',
    num: '04',
    title: 'Startup MVP & SaaS Development',
    shortTitle: 'Startup MVPs',
    tagline: 'Launch investor-grade full-stack web products with complete source code & IP ownership.',
    intro:
      'End-to-end product engineering for early-stage founders — taking a concept from wireframe and database architecture to a deployed, testable SaaS MVP.',
    demoType: 'mvp',
    startingPrice: '₹65,000+',
    deliveryWindow: '21–35 Days',
    briefCategory: 'Full-Stack Startup MVP (₹65,000+)',
    problemsAddressed: [
      'Months of engineering delay before validating a product with real users',
      'Fragile no-code prototypes that cannot scale or transfer clean IP',
      'Lack of clean API documentation and CI/CD deployment pipelines',
    ],
    capabilities: [
      'Next.js / React + Node.js or Python FastAPI backend',
      'Authentication, team workspaces, and subscription readiness',
      'Cloud hosting & CI/CD automation',
      '100% source code & technical documentation handover',
    ],
    processSteps: [
      { step: '01 / MVP Scoping', detail: 'Prioritize core v1 features for launch velocity.' },
      { step: '02 / UX & Data Model', detail: 'Design product interface and multi-tenant schema.' },
      { step: '03 / Iterative Sprints', detail: 'Ship frontend, APIs, and integrations in milestones.' },
      { step: '04 / IP Handover', detail: 'Deploy production build and transfer repository.' },
    ],
  },
];

export function getServiceBySlug(slug: string): StudioService | undefined {
  return studioServices.find((s) => s.slug === slug);
}
