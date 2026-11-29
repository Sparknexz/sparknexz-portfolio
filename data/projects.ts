export interface ProjectKit {
  id: string;
  category: 'ai' | 'fullstack' | 'security';
  domainLabel: string;
  title: string;
  desc: string;
  stack: string[];
}

export const projectsData: ProjectKit[] = [
  {
    id: 'KIT-01',
    category: 'ai',
    domainLabel: 'AI & Data Science',
    title: 'AI Resume Analyzer & ATS Job Matcher',
    desc: 'NLP-powered resume parser that scores candidate CVs against job descriptions, extracts skill gaps, and recommends tailored roles.',
    stack: ['Python', 'Streamlit', 'NLP', 'SQLite']
  },
  {
    id: 'KIT-02',
    category: 'ai',
    domainLabel: 'AI & Data Science',
    title: 'Phishing URL & Fake News Detection System',
    desc: 'Dual-model machine learning classifier inspecting 30+ lexical URL features and article credibility with a live web dashboard.',
    stack: ['Python', 'Scikit-Learn', 'Flask', 'Chart.js']
  },
  {
    id: 'KIT-03',
    category: 'ai',
    domainLabel: 'AI & Data Science',
    title: 'Smart Crop Leaf Disease & Yield Predictor',
    desc: 'CNN image classifier diagnosing 25+ crop leaf diseases from leaf photos with organic and chemical treatment suggestions.',
    stack: ['TensorFlow', 'React', 'FastAPI', 'Python']
  },
  {
    id: 'KIT-04',
    category: 'ai',
    domainLabel: 'AI & Data Science',
    title: 'Customer Churn & Sales Forecasting Dashboard',
    desc: 'Predictive analytics web app identifying high-risk churn customers and forecasting quarterly revenue using Random Forest models.',
    stack: ['Python', 'Pandas', 'React', 'Recharts']
  },
  {
    id: 'KIT-05',
    category: 'fullstack',
    domainLabel: 'Full-Stack Web',
    title: 'Multi-Role Service & Technician Dispatch App',
    desc: '3-role web portal (Customer, Admin, Technician) with live booking assignment, inventory logs, and OTP job verification.',
    stack: ['React', 'Node.js', 'Express', 'MySQL']
  },
  {
    id: 'KIT-06',
    category: 'fullstack',
    domainLabel: 'Full-Stack Web',
    title: 'Smart Clinic Appointment & e-Prescription Portal',
    desc: 'Clinic management web app with doctor slot scheduling, patient history records, and downloadable PDF digital prescriptions.',
    stack: ['React', 'Node.js', 'MongoDB', 'Tailwind']
  },
  {
    id: 'KIT-07',
    category: 'fullstack',
    domainLabel: 'Full-Stack Web',
    title: 'College Placement & Internship Tracking Portal',
    desc: 'Campus recruitment platform filtering eligible students by CGPA, tracking drive rounds, and exporting placement reports.',
    stack: ['Next.js', 'Node.js', 'PostgreSQL', 'Tailwind']
  },
  {
    id: 'KIT-08',
    category: 'fullstack',
    domainLabel: 'Full-Stack Web',
    title: 'SME Expense Tracker & GST Invoice Generator',
    desc: 'Cloud accounting web app for small businesses to track cashflow, manage vendor ledgers, and export GST PDF invoices.',
    stack: ['React', 'Express', 'MySQL', 'PDFKit']
  },
  {
    id: 'KIT-09',
    category: 'security',
    domainLabel: 'Cybersecurity & Cloud',
    title: 'AES-256 Encrypted File Sharing & Document Vault',
    desc: 'Zero-knowledge secure file transfer portal with client-side AES encryption, time-expiring links, and access audit logs.',
    stack: ['Node.js', 'React', 'Web Crypto', 'MongoDB']
  },
  {
    id: 'KIT-10',
    category: 'security',
    domainLabel: 'Cybersecurity & Cloud',
    title: 'Real-Time Website Uptime & Security Header Auditor',
    desc: 'Automated scanner auditing SSL certificate expiry, HTTP security headers (CSP, HSTS), and endpoint response latency.',
    stack: ['Python', 'Flask', 'SQLite', 'Tailwind']
  }
];
