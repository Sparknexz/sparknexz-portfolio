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
    domainLabel: 'Agentic AI & Multimodal',
    title: 'Autonomous Codebase Bug-Fixer & PR Reviewer Agent',
    desc: 'AST-driven multi-agent system that inspects GitHub repositories, detects security vulnerabilities and logic bugs, and generates verified code patches with unit tests.',
    stack: ['Python', 'LangGraph', 'React', 'SQLite']
  },
  {
    id: 'KIT-02',
    category: 'ai',
    domainLabel: 'Agentic AI & Multimodal',
    title: 'Local-First Vernacular Voice RAG Assistant (Tamil + English)',
    desc: 'Offline Edge-AI study assistant that answers spoken Tamil and Tanglish queries from college PDFs with exact page citations using local Small Language Models.',
    stack: ['Python', 'Whisper', 'Ollama', 'Streamlit']
  },
  {
    id: 'KIT-03',
    category: 'ai',
    domainLabel: 'Agentic AI & Multimodal',
    title: 'Deepfake Audio & Real-Time Screen-Share Scam Detector',
    desc: 'Real-time fraud shield combining MFCC vocal spectrogram analysis for AI voice cloning detection and OCR screen-overlay alerts for fake UPI/banking scams.',
    stack: ['Python', 'PyTorch', 'Librosa', 'FastAPI']
  },
  {
    id: 'KIT-04',
    category: 'ai',
    domainLabel: 'Agentic AI & Multimodal',
    title: 'Micro-Expression & Cognitive Load Interview Analyzer',
    desc: 'Computer-vision proctoring engine tracking eye-gaze vectors, facial action units, and tab-switch telemetry to score candidate stress and integrity metrics.',
    stack: ['Python', 'MediaPipe', 'OpenCV', 'React']
  },
  {
    id: 'KIT-05',
    category: 'fullstack',
    domainLabel: 'Next-Gen Full-Stack',
    title: 'Local-First Collaborative Whiteboard & Offline Sync Engine',
    desc: 'Zero-latency multiplayer canvas powered by Conflict-Free Replicated Data Types (CRDTs) and IndexedDB that auto-merges edits seamlessly after offline work.',
    stack: ['React', 'Yjs CRDT', 'IndexedDB', 'Node.js']
  },
  {
    id: 'KIT-06',
    category: 'fullstack',
    domainLabel: 'Next-Gen Full-Stack',
    title: 'Smart Micro-Grid P2P Solar Energy Trading Simulator',
    desc: 'Peer-to-peer neighborhood energy marketplace with live IoT smart-meter telemetry, dynamic auction pricing, and automated ledger settlement.',
    stack: ['Next.js', 'Node.js', 'WebSockets', 'PostgreSQL']
  },
  {
    id: 'KIT-07',
    category: 'fullstack',
    domainLabel: 'Next-Gen Full-Stack',
    title: 'Decentralized Academic Credential & Skill-Graph Verifier',
    desc: 'Tamper-proof degree and hackathon badge verification portal using SHA-256 cryptographic hashing, Merkle tree proofs, and instant QR code validation.',
    stack: ['React', 'Node.js', 'Merkle Tree', 'MongoDB']
  },
  {
    id: 'KIT-08',
    category: 'fullstack',
    domainLabel: 'Next-Gen Full-Stack',
    title: 'Predictive Cold-Chain & Perishable Spoilage Tracker',
    desc: 'Supply-chain telemetry web app simulating transit temperature and humidity logs to predict remaining shelf-life and trigger spoilage alerts.',
    stack: ['React', 'FastAPI', 'Scikit-Learn', 'MySQL']
  },
  {
    id: 'KIT-09',
    category: 'security',
    domainLabel: 'Cybersecurity & Privacy',
    title: 'Post-Quantum Cryptography (PQC) Secure File Vault',
    desc: 'Quantum-resistant encrypted file-sharing portal implementing NIST-standardized ML-KEM (Kyber) lattice cryptography with zero-knowledge time-expiring links.',
    stack: ['Python', 'liboqs PQC', 'React', 'SQLite']
  },
  {
    id: 'KIT-10',
    category: 'security',
    domainLabel: 'Cybersecurity & Privacy',
    title: 'API Honeypot & Automated Attacker Fingerprinting System',
    desc: 'Cyber-deception platform deploying decoy REST API endpoints to capture intrusion payloads, fingerprint attacker behavior, and visualize live threat telemetry.',
    stack: ['Python', 'FastAPI', 'React', 'SQLite']
  }
];

export function getProjectSlug(kit: ProjectKit): string {
  return `${kit.id.toLowerCase()}-${kit.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')}`;
}

export function getProjectBySlug(slug: string): ProjectKit | undefined {
  return projectsData.find(
    (kit) => getProjectSlug(kit) === slug || kit.id.toLowerCase() === slug.toLowerCase()
  );
}
