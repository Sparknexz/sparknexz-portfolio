export type ProjectCategory =
  | 'Web Development'
  | 'Artificial Intelligence'
  | 'Cybersecurity'
  | 'IoT'
  | 'Data Analytics'
  | 'Full-Stack Applications';

export type ProjectAvailability = 'Free' | 'Premium (WhatsApp Enquiry)';
export type ProjectDifficulty = 'Intermediate' | 'Advanced';

export interface ProjectStoreItem {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  availability: ProjectAvailability;
  difficulty: ProjectDifficulty;
  overview: string;
  problemStatement: string;
  techStack: string[];
  features: string[];
  architecture: string;
  screenshots: { src: string; alt: string; caption: string }[];
  demoInfo: string;
  documentation: string[];
  setupGuide: string;
  vivaPreparation: string;
  freeDownloadEndpoint?: string;
  freeDownloadFilename?: string;
}

export const projectCategories: ProjectCategory[] = [
  'Web Development',
  'Artificial Intelligence',
  'Cybersecurity',
  'IoT',
  'Data Analytics',
  'Full-Stack Applications',
];

export const projectStoreItems: ProjectStoreItem[] = [
  {
    id: 'KIT-07',
    slug: 'decentralized-credential-verifier',
    title: 'VeriCred — Decentralized Credential Verifier',
    category: 'Full-Stack Applications',
    availability: 'Free',
    difficulty: 'Advanced',
    overview:
      'A 100% local, zero-cloud full-stack cryptographic credential verification platform powered by React 18, Vite, Tailwind CSS, Node.js, Express, and SQLite3. Implements RFC 9162 domain-separated SHA-256 Binary Merkle Trees and ECDSA P-256 digital signatures.',
    problemStatement:
      'Academic certificates and hackathon credentials are frequently forged or require slow manual verification by employers and institutions without exposing centralized private databases.',
    techStack: ['React 18', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'SQLite3', 'ECDSA P-256', 'SHA-256'],
    features: [
      'Batch Issuer with ECDSA P-256 digital signing and interactive Merkle Tree visualizer',
      'Selective Disclosure with claimBindingHash for privacy-preserving verification',
      'A4 Landscape PDF certificates with embedded QR/JSON proofs',
      'Byte-level tamper replay and Bulk HR CSV verification',
    ],
    architecture:
      'Three-tier local architecture: React 18 + Vite client communicating over REST with a Node.js + Express cryptographic engine backed by SQLite3 persistence.',
    screenshots: [
      {
        src: '/images/kits/SparkNexz_KIT07_Preview.png',
        alt: 'VeriCred KIT-07 Batch Issuer and Merkle Tree Visualizer',
        caption: 'Batch Issuer, ECDSA P-256 Signing & Interactive Merkle Tree Visualizer',
      },
      {
        src: '/images/kits/vericred-system-architecture.png',
        alt: 'VeriCred System Architecture Diagram',
        caption: 'System Architecture Diagram',
      },
      {
        src: '/images/kits/vericred-dfd-diagram.png',
        alt: 'VeriCred Data Flow Diagram',
        caption: 'Data Flow Diagram (DFD)',
      },
      {
        src: '/images/kits/vericred-tab1-issuer.png',
        alt: 'VeriCred Issuer Interface',
        caption: 'Issuer & Credential Generation View',
      },
    ],
    demoInfo: 'Includes local one-click runners (start_project.bat / start_project.sh) for immediate live local demo.',
    documentation: [
      'Phase 0 Synopsis (.docx) & Base Paper Reference',
      'Review 1, 2 & 3 PowerPoint (.pptx) decks + Architecture/DFD/ER/UML diagrams',
      'Final Project Report (.docx) & PROJECT_TECHNICAL_SPEC.md',
    ],
    setupGuide: 'Requires Node.js v18+. Includes START_HERE.pdf, README_Setup_Guide.md, and one-click startup scripts.',
    vivaPreparation: 'Includes a curated 20-question Viva Cheat Sheet covering ECDSA P-256, RFC 9162 Merkle trees, and selective disclosure.',
    freeDownloadEndpoint: '/api/kits/KIT-07/download',
    freeDownloadFilename: 'SparkNexz_KIT07_Free_Project_Kit.zip',
  },
  {
    id: 'KIT-01',
    slug: 'autonomous-codebase-bug-fixer-pr-reviewer',
    title: 'Autonomous Codebase Bug-Fixer & PR Reviewer Agent',
    category: 'Artificial Intelligence',
    availability: 'Premium (WhatsApp Enquiry)',
    difficulty: 'Advanced',
    overview:
      'AST-driven multi-agent system that inspects source repositories, detects logic bugs and security issues, and proposes verified patches with unit tests.',
    problemStatement:
      'Manual code reviews miss subtle edge-case bugs and security anti-patterns when engineering teams move quickly.',
    techStack: ['Python', 'LangGraph', 'React', 'SQLite'],
    features: [
      'AST-based static analysis and multi-agent review pipeline',
      'Automated patch generation with regression test suggestions',
      'Web dashboard for inspecting flagged issues and diffs',
    ],
    architecture:
      'Python LangGraph orchestrator analyzing repository ASTs and persisting review telemetry in SQLite, paired with a React review console.',
    screenshots: [],
    demoInfo: 'Live walkthrough available via WhatsApp enquiry.',
    documentation: [
      'Project Synopsis & System Architecture',
      'Phase-wise Review Presentations',
      'Technical Report Reference',
    ],
    setupGuide: 'Step-by-step Python virtual environment and React frontend setup guide included in kit.',
    vivaPreparation: 'Covers AST parsing, multi-agent state graphs, and automated patch verification.',
  },
  {
    id: 'KIT-02',
    slug: 'vernacular-voice-rag-assistant',
    title: 'Local-First Vernacular Voice RAG Assistant (Tamil + English)',
    category: 'Artificial Intelligence',
    availability: 'Premium (WhatsApp Enquiry)',
    difficulty: 'Advanced',
    overview:
      'Offline Edge-AI study assistant that answers spoken Tamil and Tanglish queries from college PDFs with exact page citations using local Small Language Models.',
    problemStatement:
      'Students often struggle to search dense technical PDFs in English-only cloud tools when they prefer asking questions naturally in Tamil or Tanglish.',
    techStack: ['Python', 'Whisper', 'Ollama', 'Streamlit'],
    features: [
      'Local speech-to-text transcription for Tamil and English queries',
      'Retrieval-Augmented Generation (RAG) over local PDF textbooks',
      'Exact page citation and offline privacy',
    ],
    architecture:
      'Local Whisper ASR feeding a vector-indexed PDF retrieval pipeline powered by Ollama and presented via Streamlit.',
    screenshots: [],
    demoInfo: 'Live walkthrough available via WhatsApp enquiry.',
    documentation: [
      'Project Synopsis & Architecture Diagrams',
      'Review Decks & Final Report Reference',
    ],
    setupGuide: 'Includes Ollama model pull instructions and Python dependency setup.',
    vivaPreparation: 'Covers embeddings, chunking strategies, Whisper ASR, and local RAG.',
  },
  {
    id: 'KIT-03',
    slug: 'deepfake-audio-scam-detector',
    title: 'Deepfake Audio & Real-Time Screen-Share Scam Detector',
    category: 'Artificial Intelligence',
    availability: 'Premium (WhatsApp Enquiry)',
    difficulty: 'Advanced',
    overview:
      'Real-time fraud shield combining MFCC vocal spectrogram analysis for AI voice cloning detection and OCR screen-overlay alerts for suspicious payment prompts.',
    problemStatement:
      'Voice-cloning scams and screen-share UPI frauds are rising rapidly and are difficult for everyday users to spot in real time.',
    techStack: ['Python', 'PyTorch', 'Librosa', 'FastAPI'],
    features: [
      'MFCC audio feature extraction and PyTorch deepfake classifier',
      'OCR screen-overlay scanning for suspicious payment prompts',
      'FastAPI inference backend with confidence scoring',
    ],
    architecture:
      'FastAPI inference server running PyTorch audio classification alongside an OCR screening module.',
    screenshots: [],
    demoInfo: 'Live walkthrough available via WhatsApp enquiry.',
    documentation: [
      'Synopsis, DFD, UML & Architecture Diagrams',
      'Review Presentations & Report Reference',
    ],
    setupGuide: 'Includes Python environment setup and sample test audio clips.',
    vivaPreparation: 'Covers MFCC spectrograms, CNN/audio classification, and OCR pipelines.',
  },
  {
    id: 'KIT-05',
    slug: 'local-first-collaborative-whiteboard',
    title: 'Local-First Collaborative Whiteboard & Offline Sync Engine',
    category: 'Web Development',
    availability: 'Premium (WhatsApp Enquiry)',
    difficulty: 'Intermediate',
    overview:
      'Zero-latency multiplayer canvas powered by Conflict-Free Replicated Data Types (CRDTs) and IndexedDB that auto-merges edits seamlessly after offline work.',
    problemStatement:
      'Standard web collaboration tools lose edits or fail when internet connectivity drops mid-session.',
    techStack: ['React', 'Yjs CRDT', 'IndexedDB', 'Node.js'],
    features: [
      'Real-time multi-user drawing and sticky notes',
      'Offline persistence in IndexedDB with automatic CRDT merge',
      'WebSocket sync server with room isolation',
    ],
    architecture:
      'React canvas backed by Yjs CRDT state, local IndexedDB persistence, and a Node.js WebSocket relay.',
    screenshots: [],
    demoInfo: 'Live walkthrough available via WhatsApp enquiry.',
    documentation: [
      'Synopsis, Architecture & Sequence Diagrams',
      'Review Decks & Final Report Reference',
    ],
    setupGuide: 'Standard Node.js frontend and WebSocket server setup.',
    vivaPreparation: 'Covers CRDT conflict resolution, IndexedDB, and WebSocket synchronization.',
  },
  {
    id: 'KIT-06',
    slug: 'smart-microgrid-solar-trading-simulator',
    title: 'Smart Micro-Grid P2P Solar Energy Trading Simulator',
    category: 'IoT',
    availability: 'Premium (WhatsApp Enquiry)',
    difficulty: 'Advanced',
    overview:
      'Peer-to-peer neighborhood energy marketplace simulating IoT smart-meter telemetry, dynamic auction pricing, and automated ledger settlement.',
    problemStatement:
      'Surplus rooftop solar energy is often underutilized without transparent neighborhood-level metering and settlement.',
    techStack: ['Next.js', 'Node.js', 'WebSockets', 'PostgreSQL'],
    features: [
      'Simulated IoT smart-meter telemetry stream',
      'Dynamic peer-to-peer energy auction pricing',
      'PostgreSQL transaction ledger and live analytics dashboard',
    ],
    architecture:
      'Next.js dashboard connected via WebSockets to a Node.js telemetry simulator and PostgreSQL ledger.',
    screenshots: [],
    demoInfo: 'Live walkthrough available via WhatsApp enquiry.',
    documentation: [
      'Synopsis, ER Diagram & System Architecture',
      'Review Decks & Report Reference',
    ],
    setupGuide: 'Includes database schema script and telemetry simulator runner.',
    vivaPreparation: 'Covers IoT telemetry simulation, WebSockets, and double-entry ledger logic.',
  },
  {
    id: 'KIT-08',
    slug: 'predictive-cold-chain-spoilage-tracker',
    title: 'Predictive Cold-Chain & Perishable Spoilage Tracker',
    category: 'Data Analytics',
    availability: 'Premium (WhatsApp Enquiry)',
    difficulty: 'Intermediate',
    overview:
      'Supply-chain telemetry web app analyzing transit temperature and humidity logs to predict remaining shelf-life and trigger spoilage alerts.',
    problemStatement:
      'Perishable goods suffer silent quality degradation during transit when temperature excursions are only discovered at delivery.',
    techStack: ['React', 'FastAPI', 'Scikit-Learn', 'MySQL'],
    features: [
      'Time-series temperature and humidity excursion tracking',
      'Scikit-Learn shelf-life prediction model',
      'Alert dashboard and batch analytics export',
    ],
    architecture:
      'React analytics frontend consuming FastAPI ML predictions backed by MySQL shipment logs.',
    screenshots: [],
    demoInfo: 'Live walkthrough available via WhatsApp enquiry.',
    documentation: [
      'Synopsis, Data Flow & ML Model Documentation',
      'Review Decks & Final Report Reference',
    ],
    setupGuide: 'Includes sample dataset, model training script, and FastAPI/React setup.',
    vivaPreparation: 'Covers regression modeling, feature engineering, and telemetry thresholds.',
  },
  {
    id: 'KIT-09',
    slug: 'post-quantum-cryptography-file-vault',
    title: 'Post-Quantum Cryptography (PQC) Secure File Vault',
    category: 'Cybersecurity',
    availability: 'Premium (WhatsApp Enquiry)',
    difficulty: 'Advanced',
    overview:
      'Quantum-resistant encrypted file-sharing portal implementing NIST-standardized ML-KEM (Kyber) lattice cryptography with time-expiring access links.',
    problemStatement:
      'Traditional RSA/ECC key exchanges face future "harvest now, decrypt later" risks from quantum computing.',
    techStack: ['Python', 'liboqs PQC', 'React', 'SQLite'],
    features: [
      'NIST ML-KEM (Kyber) key encapsulation for file encryption',
      'Time-expiring secure share links',
      'Audit log of vault access and key lifecycle',
    ],
    architecture:
      'Python cryptographic backend using liboqs paired with a React vault interface and SQLite metadata store.',
    screenshots: [],
    demoInfo: 'Live walkthrough available via WhatsApp enquiry.',
    documentation: [
      'Synopsis, Cryptographic Flow & Architecture Diagrams',
      'Review Decks & Final Report Reference',
    ],
    setupGuide: 'Includes Python liboqs installation notes and local run scripts.',
    vivaPreparation: 'Covers lattice-based cryptography, ML-KEM key encapsulation, and AES-GCM.',
  },
  {
    id: 'KIT-10',
    slug: 'api-honeypot-attacker-fingerprinting',
    title: 'API Honeypot & Automated Attacker Fingerprinting System',
    category: 'Cybersecurity',
    availability: 'Premium (WhatsApp Enquiry)',
    difficulty: 'Intermediate',
    overview:
      'Cyber-deception platform deploying decoy REST API endpoints to capture intrusion payloads, fingerprint attacker behavior, and visualize threat telemetry.',
    problemStatement:
      'Automated scanners and attackers probe APIs continuously before defenders notice unusual payload patterns.',
    techStack: ['Python', 'FastAPI', 'React', 'SQLite'],
    features: [
      'Configurable decoy REST API endpoints',
      'Payload capture and attacker behavior fingerprinting',
      'Live threat telemetry dashboard in React',
    ],
    architecture:
      'FastAPI decoy router logging structured intrusion telemetry to SQLite for visualization in React.',
    screenshots: [],
    demoInfo: 'Live walkthrough available via WhatsApp enquiry.',
    documentation: [
      'Synopsis, Threat Model & Architecture Diagrams',
      'Review Decks & Final Report Reference',
    ],
    setupGuide: 'Includes FastAPI decoy server and React dashboard setup instructions.',
    vivaPreparation: 'Covers cyber-deception, REST honeypots, and request fingerprinting.',
  },
];

export function getProjectStoreItemBySlug(slug: string): ProjectStoreItem | undefined {
  return projectStoreItems.find((item) => item.slug === slug);
}
