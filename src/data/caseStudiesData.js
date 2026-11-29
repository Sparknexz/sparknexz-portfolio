export const caseStudiesData = [
  {
    id: 'field-service-ecosystem',
    title: 'Multi-Portal Field Service & Technician Ecosystem',
    category: 'Custom Web Portal & Workflow Automation',
    tagline: 'End-to-end digital operations for 45+ field technicians across Western Tamil Nadu.',
    clientType: 'Commercial HVAC & Industrial Equipment Maintenance Provider',
    problem: 'Client was managing 120+ monthly maintenance tickets via informal WhatsApp groups and physical paper job sheets. Dispatchers had zero real-time visibility into technician whereabouts, leading to billing disputes, lost replacement parts, and delayed customer sign-offs.',
    solution: 'Engineered a unified 3-tier web portal ecosystem: 1) Admin Super-Control Panel for automated ticket allocation and parts inventory tracking; 2) Mobile-First Technician Web App with customer OTP verification at job commencement and job completion; 3) Transparent Customer Portal with digital signature capture, instant GST invoice download, and service history logs.',
    keyResults: [
      { metric: '94%', label: 'Reduction in job verification disputes via dual OTP validation' },
      { metric: '3.8 Hours', label: 'Average turnaround time cut per service dispatch' },
      { metric: '₹1.8L/mo', label: 'Recovered leakages in spare parts reconciliation' },
      { metric: '45+', label: 'Active field technicians onboarded with zero training friction' }
    ],
    techStack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Tailwind CSS', 'WhatsApp Business API', 'AWS S3'],
    features: [
      'Customer Web App with ticket raising & instant status tracker',
      'Technician workflow with Geo-timestamped Start/End Job OTP verification',
      'Central Admin Dispatcher Dashboard with route balancing',
      'Digital signature capture on mobile touchscreens',
      'Automated WhatsApp notifications for technician arrival and job closure'
    ],
    demoMessage: 'Hi SparkNexz, I saw your Multi-Portal Field Service & Technician Ecosystem case study and would like to see a live demo for my business.'
  },
  {
    id: 'training-institute-portal',
    title: 'Technical Training Institute & Masterclass Portal',
    category: 'EdTech & Lead Generation Platform',
    tagline: 'High-converting course showcase and student enrollment portal that boosted admissions by 210%.',
    clientType: 'Premier Coding & Skill Development Academy (Erode & Coimbatore)',
    problem: 'The institute relied on third-party Google Forms and slow WordPress pages that took 4.8 seconds to load on mobile 4G. Potential students dropped off before enrolling, course syllabus downloads were un-tracked, and batch seat limits were handled manually.',
    solution: 'Designed and deployed an ultra-fast, mobile-first learning academy portal. Integrated dynamic course syllabi preview, instant WhatsApp brochure delivery upon phone verification, batch registration with live seat counter, and a comprehensive student enrollment CRM dashboard for the administration.',
    keyResults: [
      { metric: '210%', label: 'Increase in qualified student inquiries within 60 days of launch' },
      { metric: '650ms', label: 'Lightning-fast mobile load time (down from 4.8s on previous site)' },
      { metric: '1,450+', label: 'Course syllabus downloads captured directly into WhatsApp funnel' },
      { metric: '100%', label: 'Elimination of manual batch overbooking conflicts' }
    ],
    techStack: ['React (Vite)', 'Tailwind CSS', 'FastAPI (Python)', 'MongoDB', 'Razorpay Webhooks', 'Cloudflare CDN'],
    features: [
      'Interactive curriculum roadmap explorer with video previews',
      '1-Click WhatsApp syllabus download trigger with verified lead capture',
      'Real-time batch calendar with remaining seat counters',
      'Automated student registration & ID card generation',
      'Admin admission pipeline dashboard with WhatsApp follow-up triggers'
    ],
    demoMessage: 'Hi SparkNexz, I saw your Technical Training Institute & Masterclass Portal case study and would like to see a live demo for our academy.'
  },
  {
    id: 'bi-productivity-suite',
    title: 'Modular Business Productivity & BI Analytics Suite',
    category: 'SaaS MVP & Enterprise Web App',
    tagline: 'All-in-one lightweight operational dashboard replacing clunky multi-app enterprise subscriptions.',
    clientType: 'Textile Export & Manufacturing Enterprise (Erode Industrial Belt)',
    problem: 'Management was toggling between disconnected desktop spreadsheets, accounting software, and email attachments to reconcile weekly loom output, dyeing batch yields, and overseas dispatch status. Senior directors had no live view of factory efficiency.',
    solution: 'Built a lightweight, modular browser-based workspace featuring an embedded smart data grid, real-time batch productivity charts, dynamic production yield trackers, and an executive KPI summary card. Accessible securely from tablets on the factory floor and executive smartphones.',
    keyResults: [
      { metric: '18 Hrs', label: 'Executive reporting time saved every single week' },
      { metric: '100%', label: 'Real-time visibility into factory loom downtime & yarn stock' },
      { metric: '67%', label: 'Cost savings compared to enterprise ERP license overheads' },
      { metric: 'Zero', label: 'Software installation needed; 100% web browser accessible' }
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Chart.js / Recharts', 'PostgreSQL', 'Docker'],
    features: [
      'Dynamic spreadsheet grid with in-line cell calculation and validation',
      'Interactive executive KPI dashboard with automated weekly PDF exports',
      'Role-based permissions (Floor Supervisor, Quality Inspector, Managing Director)',
      'Real-time downtime alert broadcast to management smartphones',
      'Historical yarn inventory vs. fabric dispatch reconciliation'
    ],
    demoMessage: 'Hi SparkNexz, I saw your Modular Business Productivity & BI Analytics Suite case study and would like to discuss a custom internal portal for our company.'
  },
  {
    id: 'healthcare-patient-portal',
    title: 'Local Healthcare / Clinic Appointment & Patient Portal',
    category: 'Healthcare Booking & Practice Management',
    tagline: 'Zero-wait scheduling and automated WhatsApp reminders for a multi-specialty polyclinic.',
    clientType: 'Multi-Specialty Healthcare Clinic & Diagnostic Center',
    problem: 'Clinic reception was flooded with 80+ daily phone calls for token status and appointment slots. Patients experienced long waiting-room crowding, while doctors faced a 25% no-show rate for evening consultations due to forgotten timings.',
    solution: 'Architected a frictionless, mobile-first patient booking flow requiring no account passwords. Patients pick doctor, date, and morning/evening slot in 3 taps. Automatically triggers WhatsApp token confirmation, Google Maps directions, and 2-hour pre-appointment reminders with easy 1-click rescheduling.',
    keyResults: [
      { metric: '68%', label: 'Reduction in clinic reception phone calls for appointments' },
      { metric: '72%', label: 'Drop in patient no-show rates via timed WhatsApp reminders' },
      { metric: '4.9/5', label: 'Average patient satisfaction score based on 450+ reviews' },
      { metric: '3 Taps', label: 'Entire appointment booking completed in under 45 seconds' }
    ],
    techStack: ['React', 'Tailwind CSS', 'Express.js', 'Redis (Slot Locking)', 'PostgreSQL', 'Twilio/Interakt WhatsApp API'],
    features: [
      'Doctor schedule management with custom consultation intervals & leaves',
      'Live token queue display accessible on patient mobile phones',
      'Automated 2-hour WhatsApp appointment reminder with Google Calendar sync',
      'Emergency broadcast alert system for unexpected doctor leaves',
      'Clean prescription & lab report retrieval portal for patients'
    ],
    demoMessage: 'Hi SparkNexz, I saw your Healthcare / Clinic Appointment & Patient Portal case study and would like to see a demo for our clinic.'
  }
];
