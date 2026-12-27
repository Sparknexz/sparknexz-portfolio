import React from 'react';
import Link from 'next/link';
import BrandLogo from '@/components/BrandLogo';

export default function Footer() {
  return (
    <footer className="bg-void text-ink border-t border-subtle relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-subtle">
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" aria-label="SparkNexz Home" className="inline-block">
              <BrandLogo size="md" />
            </Link>
            <p className="text-sm text-muted leading-relaxed max-w-sm">
              Learn. Build. Deploy. Bridging technical education and real-world software engineering for students, startups, and institutions.
            </p>
            <div className="pt-1 font-mono text-[11px] text-muted space-y-1">
              <p className="text-ink/90">MSME Registered • UDYAM-TN-07-0162855</p>
              <p>NIC 62011 &amp; 62012 • Computer Programming &amp; Consultancy</p>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
              Divisions
            </h3>
            <ul className="space-y-2.5 text-sm text-ink/85">
              <li>
                <Link href="/academy" className="hover:text-cyan transition-colors">
                  SparkNexz Academy
                </Link>
              </li>
              <li>
                <Link href="/academy/courses" className="hover:text-cyan transition-colors">
                  Course Catalogue
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-cyan transition-colors">
                  Software Studio
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-cyan transition-colors">
                  Project Store
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-ink/85">
              <li>
                <Link href="/about" className="hover:text-cyan transition-colors">
                  About SparkNexz
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-cyan transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/certifications" className="hover:text-cyan transition-colors">
                  Certifications
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-cyan transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
              Legal
            </h3>
            <ul className="space-y-2.5 text-sm text-ink/85">
              <li>
                <Link href="/privacy-policy" className="hover:text-cyan transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-cyan transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/projects/decentralized-credential-verifier"
                  className="hover:text-cyan transition-colors"
                >
                  VeriCred Free Kit
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
              Connect
            </h3>
            <ul className="space-y-2.5 text-sm text-ink/85">
              <li>
                <a href="tel:+919344110269" className="hover:text-cyan transition-colors">
                  +91 93441 10269
                </a>
              </li>
              <li>
                <a
                  href="mailto:sparknexz@gmail.com"
                  className="hover:text-cyan transition-colors break-all"
                >
                  sparknexz@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/spark_nexz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan transition-colors"
                >
                  Instagram @spark_nexz
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-muted">
          <p>© {new Date().getFullYear()} SparkNexz. All rights reserved.</p>
          <p className="font-mono text-[11px]">
            0143, Suriyampalayam, RN Pudhur, Erode, Tamil Nadu – 638005
          </p>
        </div>
      </div>
    </footer>
  );
}
