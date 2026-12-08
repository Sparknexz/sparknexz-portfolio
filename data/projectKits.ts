export type KitPriceType = 'free' | 'paid';

export interface KitScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface VerifiedKitContentItem {
  id: string;
  label: string;
  detail: string;
  verified: boolean;
  pathHint: string;
}

export interface KitDownloadConfig {
  enabled: boolean;
  apiEndpoint: string;
  archiveFilename: string;
  envUrlKey: string;
  estimatedSizeLabel: string;
  sha256: string;
}

export interface CatalogProjectKit {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  priceType: KitPriceType;
  priceLabel: string;
  proPriceLabel?: string;
  category: string;
  domainTag: string;
  description: string;
  highlights: string[];
  stack: string[];
  screenshots: KitScreenshot[];
  verifiedContents: VerifiedKitContentItem[];
  download: KitDownloadConfig;
  featuredOnHome: boolean;
}

export const projectKitsCatalog: CatalogProjectKit[] = [
  {
    id: 'KIT-07',
    slug: 'decentralized-credential-verifier',
    title: 'VeriCred — Decentralized Credential Verifier',
    subtitle: 'ECDSA P-256 digital signatures, RFC 9162 SHA-256 Binary Merkle Trees, and SQLite3 local verification',
    priceType: 'free',
    priceLabel: 'Free',
    category: 'Sample Project Kit',
    domainTag: 'Cryptographic Full-Stack',
    description:
      'A 100% local, zero-cloud full-stack cryptographic credential verification platform powered by React 18, Vite, Tailwind CSS, Node.js, Express, and SQLite3. Implements RFC 9162 domain-separated SHA-256 Binary Merkle Trees, ECDSA P-256 (prime256v1) digital signatures, Selective Disclosure with claimBindingHash, A4 Landscape PDF certificates with embedded QR/JSON proofs, byte-level tamper replay, Bulk HR CSV screening, and a 5,000-student Merkle vs. linear benchmark.',
    highlights: [
      'No login or email wall required to download the complete 12.3 MB educational kit',
      'Full 5-phase academic & engineering structure preserved (Base Paper, Design/UML, Partial Build, Final Report/Viva, Source Code)',
      'Includes START_HERE.pdf, LICENSE.md, README.md, SparkNexz_Support.pdf, and verified one-click runners',
    ],
    stack: ['React 18', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'SQLite3', 'ECDSA P-256', 'SHA-256'],
    screenshots: [
      {
        src: '/images/kits/SparkNexz_KIT07_Preview.png',
        alt: 'VeriCred KIT-07 — Batch Issuer & Interactive Merkle Tree Visualizer',
        caption: 'VeriCred Batch Issuer, ECDSA P-256 Signing & Interactive Merkle Tree Visualizer (1280×720)',
      },
    ],
    verifiedContents: [
      {
        id: 'source-code',
        label: 'Source code',
        detail: 'Complete React 18 + Vite + Tailwind frontend (client/) and Node.js + Express + SQLite3 backend (server/) with sample dataset.',
        verified: true,
        pathHint: '05_Source_Code_and_OneClick_Runner/client & server',
      },
      {
        id: 'review-presentations',
        label: 'Phase-wise review presentations',
        detail: 'Original Review 1, Review 2, and Review 3 PowerPoint (.pptx) decks plus 4 Architecture, DFD, ER & UML diagrams.',
        verified: true,
        pathHint: '02_Phase_1_... / 03_Phase_2_... / 04_Phase_3_...',
      },
      {
        id: 'project-report',
        label: 'Project report reference',
        detail: 'Full Anna University format Final Project Report (.docx) and PROJECT_TECHNICAL_SPEC.md reference.',
        verified: true,
        pathHint: '04_Phase_3_Final_Review_Report_&_Viva/Final_Project_Report_Anna_University.docx',
      },
      {
        id: 'synopsis',
        label: 'Synopsis',
        detail: 'Phase 0 Synopsis (.docx) plus authorized Base Paper (CC BY 4.0) and Supporting Paper (CC BY-NC-ND 4.0) PDFs.',
        verified: true,
        pathHint: '01_Phase_0_Base_Paper_&_Synopsis/',
      },
      {
        id: 'setup-instructions',
        label: 'Setup instructions',
        detail: 'Root START_HERE.pdf, README.md, SparkNexz_Support.pdf, and README_Setup_Guide.md with Node.js v18+ instructions.',
        verified: true,
        pathHint: 'START_HERE.pdf & README_Setup_Guide.md',
      },
      {
        id: 'viva-materials',
        label: 'Viva preparation materials',
        detail: 'Curated 20-question Viva Cheat Sheet (.docx) covering ECDSA P-256, RFC 9162 Merkle trees, and selective disclosure.',
        verified: true,
        pathHint: '04_Phase_3_Final_Review_Report_&_Viva/Viva_20_Questions_CheatSheet.docx',
      },
      {
        id: 'one-click-runner',
        label: 'One-click runner',
        detail: 'Verified start_project.bat (Windows) and start_project.sh (macOS/Linux) scripts that check Node, install dependencies, and launch.',
        verified: true,
        pathHint: '05_Source_Code_and_OneClick_Runner/start_project.bat & .sh',
      },
    ],
    download: {
      enabled: true,
      apiEndpoint: '/api/kits/KIT-07/download',
      archiveFilename: 'SparkNexz_KIT07_Free_Project_Kit.zip',
      envUrlKey: 'KIT_07_DOWNLOAD_URL',
      estimatedSizeLabel: '12.3 MB ZIP (44 files)',
      sha256: 'DB953460414FBB73BB77CD1AC153BE3EE94D5EB9620C0155229D796740974335',
    },
    featuredOnHome: true,
  },
];

export function getFreeProjectKits(): CatalogProjectKit[] {
  return projectKitsCatalog.filter((kit) => kit.priceType === 'free');
}

export function getKitBySlug(slug: string): CatalogProjectKit | undefined {
  return projectKitsCatalog.find((kit) => kit.slug === slug);
}

export function getKitById(id: string): CatalogProjectKit | undefined {
  return projectKitsCatalog.find((kit) => kit.id.toUpperCase() === id.toUpperCase());
}
