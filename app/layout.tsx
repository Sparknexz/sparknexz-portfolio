import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Syne, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const syne = Syne({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://sparknexz.com'),
  title: 'SparkNexz — Digital Product Engineering & Final-Year Project Kits',
  description: 'SparkNexz engineers high-converting websites, custom full-stack web applications, and ready-to-submit final-year engineering & MCA project kits.',
  keywords: [
    'web engineering',
    'full-stack apps',
    'final year project kits',
    'SparkNexz',
    'Erode web development',
    'React Next.js apps',
    'MCA final year projects',
    'CSE engineering projects'
  ],
  openGraph: {
    title: 'SparkNexz — Digital Product Engineering & Final-Year Project Kits',
    description: 'SparkNexz engineers high-converting websites, custom full-stack web applications, and ready-to-submit final-year engineering & MCA project kits.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${plusJakartaSans.variable} ${syne.variable} ${jetbrainsMono.variable} editorial-grid text-obsidian antialiased selection:bg-cobalt selection:text-white overflow-x-hidden font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
