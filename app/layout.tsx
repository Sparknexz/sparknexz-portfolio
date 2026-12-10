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

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.sparknexz.in'),
  title: 'SparkNexz — Engineering What’s Next | Digital Technology Studio',
  description:
    'Independent digital technology studio in Erode, Tamil Nadu. High-performance websites, custom web applications, booking systems, startup MVPs, and final-year engineering project kits.',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/favicon.svg',
  },
  keywords: [
    'SparkNexz',
    'digital technology studio',
    'web engineering',
    'custom web applications',
    'Next.js development studio',
    'Erode web development',
    'final year project kits',
    'MCA CSE project kits',
  ],
  openGraph: {
    title: 'SparkNexz — Engineering What’s Next',
    description:
      'From high-performance websites to intelligent software, SparkNexz engineers digital experiences built around real business needs.',
    type: 'website',
    url: 'https://www.sparknexz.in',
  },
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
