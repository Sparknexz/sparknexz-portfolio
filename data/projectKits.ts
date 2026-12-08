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
    title: 'Decentralized Credential Verifier',
    subtitle: 'SHA-256 cryptographic hashing, Merkle tree proofs, and instant QR validation portal',
    priceType: 'free',
    priceLabel: 'Free',
    category: 'Sample Project Kit',
    domainTag: 'Cryptographic Full-Stack',
    description:
      'A complete, ready-to-run sample final-year project kit demonstrating tamper-proof academic credential issuance and instant verification using SHA-256 hashing, Merkle tree inclusion proofs, and QR verification payloads.',
    highlights: [
      'No login or email wall required to download the sample kit',
      'Clean modular source code with deterministic SHA-256 & Merkle proof verification',
      'Includes academic documentation templates, phase-wise review decks, and viva prep',
    ],
    stack: ['Node.js', 'HTML/CSS/JS', 'SHA-256', 'Merkle Tree', 'QR Verification'],
    screenshots: [
      {
        src: '/images/kits/kit-07-verifier-dashboard.svg',
        alt: 'Decentralized Credential Verifier — Issuance and Merkle Root Dashboard preview',
        caption: 'Credential Issuance & Merkle Root Dashboard',
      },
      {
        src: '/images/kits/kit-07-qr-validation.svg',
        alt: 'Decentralized Credential Verifier — Instant QR Proof Verification preview',
        caption: 'Instant Tamper-Proof QR & Hash Validation',
      },
      {
        src: '/images/kits/kit-07-bundle-structure.svg',
        alt: 'KIT-07 Verified Archive Folder Structure preview',
        caption: 'Verified ZIP Archive & Documentation Layout',
      },
    ],
    verifiedContents: [
      {
        id: 'source-code',
        label: 'Source code',
        detail: 'Clean backend verifier server, Merkle tree utility, and responsive frontend UI.',
        verified: true,
        pathHint: 'source_code/',
      },
      {
        id: 'review-presentations',
        label: 'Phase-wise review presentations',
        detail: 'Structured Review 1, Review 2, and Final Review slide outlines & speaker notes.',
        verified: true,
        pathHint: 'presentations/',
      },
      {
        id: 'project-report',
        label: 'Project report reference',
        detail: 'Chapter-by-chapter academic report reference covering architecture, DFDs, and testing.',
        verified: true,
        pathHint: 'docs/Project_Report_Reference.md',
      },
      {
        id: 'synopsis',
        label: 'Synopsis',
        detail: 'Problem statement, objectives, methodology, and expected outcomes summary.',
        verified: true,
        pathHint: 'docs/Project_Synopsis.md',
      },
      {
        id: 'setup-instructions',
        label: 'Setup instructions',
        detail: 'Step-by-step local environment setup, port configuration, and verification walkthrough.',
        verified: true,
        pathHint: 'SETUP_INSTRUCTIONS.md',
      },
      {
        id: 'viva-materials',
        label: 'Viva preparation materials',
        detail: 'Curated technical viva questions and model answers on hashing, Merkle trees, and security.',
        verified: true,
        pathHint: 'docs/Viva_Preparation_Guide.md',
      },
      {
        id: 'one-click-runner',
        label: 'One-click runner',
        detail: 'Verified Windows (.bat) and macOS/Linux (.sh) launch scripts using built-in Node.js runtime.',
        verified: true,
        pathHint: 'run-verifier.bat / run-verifier.sh',
      },
    ],
    download: {
      enabled: true,
      apiEndpoint: '/api/kits/KIT-07/download',
      archiveFilename: 'KIT-07-Decentralized-Credential-Verifier.zip',
      envUrlKey: 'KIT_07_DOWNLOAD_URL',
      estimatedSizeLabel: 'Verified Sample ZIP',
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
