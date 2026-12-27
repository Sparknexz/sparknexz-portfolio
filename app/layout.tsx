import type { Metadata } from 'next';
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import { MotionConfig } from 'framer-motion';
import { SmoothScrollProvider } from '@/components/motion/MotionPrimitives';
import AmbientBackground from '@/components/background/AmbientBackground';
import PageTransition from '@/components/motion/PageTransition';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.sparknexz.in';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'SparkNexz — Learn. Build. Deploy. | Technology & Education Platform',
    template: '%s | SparkNexz',
  },
  description:
    'SparkNexz bridges technical education and real-world software development through interactive learning, practical project kits, and custom software engineering.',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/favicon.svg',
  },
  keywords: [
    'SparkNexz',
    'Learn Build Deploy',
    'SparkNexz Academy',
    'SkillQuest',
    'software development studio',
    'custom web applications',
    'student project kits',
    'final year project kits',
    'Erode technology company',
  ],
  openGraph: {
    title: 'SparkNexz — Learn. Build. Deploy.',
    description:
      'Bridging technical education and real-world software development through SparkNexz Academy, Software Studio, and Project Store.',
    type: 'website',
    url: SITE_URL,
    siteName: 'SparkNexz',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SparkNexz — Learn. Build. Deploy.',
    description:
      'Interactive technical education, practical project kits, and professional software solutions.',
  },
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'SparkNexz',
  url: SITE_URL,
  email: 'sparknexz@gmail.com',
  telephone: '+91-93441-10269',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '0143, Suriyampalayam, RN Pudhur',
    addressLocality: 'Erode',
    addressRegion: 'Tamil Nadu',
    postalCode: '638005',
    addressCountry: 'IN',
  },
  sameAs: ['https://www.instagram.com/spark_nexz'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} bg-void text-ink antialiased selection:bg-cyan/25 selection:text-cyan overflow-x-hidden font-sans`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <MotionConfig reducedMotion="user">
          <SmoothScrollProvider>
            <AmbientBackground />
            <PageTransition>{children}</PageTransition>
          </SmoothScrollProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
