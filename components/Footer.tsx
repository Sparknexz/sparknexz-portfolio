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
              Independent digital technology studio in Erode, Tamil Nadu. Engineering high-performance websites, custom software, and academic project kits.
            </p>
            <div className="pt-1 font-mono text-[11px] text-muted space-y-1">
              <p className="text-ink/90">MSME Registered • UDYAM-TN-07-0162855</p>
              <p>NIC 62011 &amp; 62012 • Computer Programming &amp; Consultancy</p>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm text-ink/85">
              <li>
                <Link href="/services/business-websites" className="hover:text-cyan transition-colors">
                  Business Websites
                </Link>
              </li>
              <li>
                <Link href="/services/custom-web-applications" className="hover:text-cyan transition-colors">
                  Custom Web Apps
                </Link>
              </li>
              <li>
                <Link href="/services/booking-management-systems" className="hover:text-cyan transition-colors">
                  Booking Systems
                </Link>
              </li>
              <li>
                <Link href="/services/startup-mvp-development" className="hover:text-cyan transition-colors">
                  Startup MVPs
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
              Studio
            </h3>
            <ul className="space-y-2.5 text-sm text-ink/85">
              <li>
                <Link href="/work" className="hover:text-cyan transition-colors">
                  Selected Work
                </Link>
              </li>
              <li>
                <Link href="/work/yuvas-petcare" className="hover:text-cyan transition-colors">
                  Yuva&apos;s Petcare
                </Link>
              </li>
              <li>
                <Link href="/work/yuva-naturals" className="hover:text-cyan transition-colors">
                  Yuva Naturals
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-cyan transition-colors">
                  About SparkNexz
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
              Academy
            </h3>
            <ul className="space-y-2.5 text-sm text-ink/85">
              <li>
                <Link href="/academy" className="hover:text-cyan transition-colors">
                  10 Final-Year Kits
                </Link>
              </li>
              <li>
                <Link href="/free-project-kits" className="hover:text-cyan transition-colors">
                  Free Project Kits
                </Link>
              </li>
              <li>
                <Link
                  href="/free-project-kits/decentralized-credential-verifier"
                  className="hover:text-cyan transition-colors"
                >
                  KIT-07 VeriCred
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-cyan transition-colors">
                  Pricing Tracks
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
                <Link href="/contact" className="hover:text-cyan transition-colors">
                  Start a Project
                </Link>
              </li>
              <li>
                <a href="tel:+919344110269" className="hover:text-cyan transition-colors">
                  +91 93441 10269
                </a>
              </li>
              <li>
                <a href="mailto:sparknexz@gmail.com" className="hover:text-cyan transition-colors break-all">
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
          <p>© 2026 SparkNexz. All rights reserved.</p>
          <p className="font-mono text-[11px]">
            0143, Suriyampalayam, RN Pudhur, Erode, Tamil Nadu – 638005
          </p>
        </div>
      </div>
    </footer>
  );
}
