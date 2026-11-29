import React from 'react';
import Logo from './Logo';
import { 
  ShieldCheck, 
  MapPin, 
  Phone, 
  Mail, 
  ExternalLink, 
  ArrowUp, 
  Award,
  Globe,
  Clock,
  Heart
} from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-12 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand Info & Government MSME Badge (5 Cols) */}
          <div className="lg:col-span-5 space-y-4">
            <a href="#" className="inline-block">
              <div className="flex items-center gap-2.5">
                {/* Custom SparkNexz Logo in Dark Theme */}
                <div className="w-10 h-10 flex-shrink-0">
                  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                    <rect width="64" height="64" rx="14" fill="#0B4DBA" />
                    <path d="M21 21L11 32L21 43" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M43 21L53 32L43 43" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M32 12L34.6 25.2L46 27.5L36.8 33.2L38.5 45.5L30.5 37.2L20.5 41.5L25.8 31.8L19.5 24.2L30.2 24.8L32 12Z" fill="#FF6B00" />
                    <circle cx="32" cy="32" r="3.2" fill="#FFFFFF" />
                  </svg>
                </div>
                <div className="flex items-center text-xl font-extrabold tracking-tight">
                  <span className="text-white">Spark</span>
                  <span className="text-brand-orange">Nexz</span>
                </div>
              </div>
            </a>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              MSME-registered software and web development studio based in Erode, Tamil Nadu. Engineering fast, high-converting web applications for local enterprises, and ready-to-submit project kits for engineering graduates.
            </p>

            {/* Government of India MSME Certificate Pill */}
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400">
                <Award className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>Government of India MSME Registered</span>
              </div>
              <div className="text-[11px] font-mono text-slate-300">
                Udyam Registration: <strong className="text-white">UDYAM-TN-07-0162855</strong>
              </div>
              <div className="text-[10px] text-slate-500">
                Enterprise Name: SPARKNEXZ • Erode District, Tamil Nadu
              </div>
            </div>
          </div>

          {/* Col 2: Navigation Links (2 Cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Studio Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a href="#solutions" className="hover:text-white transition-colors">Web Solutions</a>
              </li>
              <li>
                <a href="#work" className="hover:text-white transition-colors">Client Portfolio</a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-white transition-colors">Pricing Packages</a>
              </li>
              <li>
                <a href="#process" className="hover:text-white transition-colors">Delivery Process</a>
              </li>
              <li>
                <a href="#estimator" className="hover:text-white transition-colors">Cost Estimator</a>
              </li>
              <li>
                <a href="#student-hub" className="text-brand-orange font-semibold hover:underline">
                  Student Project Hub (10 Kits)
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Official Registered Details & Contact (5 Cols) */}
          <div className="lg:col-span-5 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Official Registered Address & Contact
            </h4>
            
            <div className="space-y-2.5 text-xs sm:text-sm">
              
              {/* Physical Address */}
              <div className="flex items-start gap-2.5 text-slate-300">
                <MapPin className="w-4 h-4 text-brand-orange flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white">SPARKNEXZ</strong><br />
                  0143, Suriyampalayam, RN Pudhur,<br />
                  Erode, Tamil Nadu — 638005, India
                </div>
              </div>

              {/* Phone / WhatsApp */}
              <div className="flex items-center gap-2.5 text-slate-300">
                <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <a href="tel:+919344110269" className="hover:text-white transition-colors">
                  +91 93441 10269 (WhatsApp & Calls)
                </a>
              </div>

              {/* Email */}
              <div className="flex items-center gap-2.5 text-slate-300">
                <Mail className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <a href="mailto:sparknexz@gmail.com" className="hover:text-white transition-colors">
                  sparknexz@gmail.com
                </a>
              </div>

              {/* Instagram */}
              <div className="flex items-center gap-2.5 text-slate-300">
                <svg className="w-4 h-4 text-pink-400 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
                <a 
                  href="https://instagram.com/spark_nexz" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-1"
                >
                  <span>@spark_nexz</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </div>

              <div className="flex items-center gap-2.5 text-slate-400 text-xs pt-1">
                <Clock className="w-4 h-4 text-slate-500 flex-shrink-0" />
                <span>Mon – Sat: 9:00 AM – 8:00 PM IST (Erode Office)</span>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} SPARKNEXZ (UDYAM-TN-07-0162855). All rights reserved.
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-slate-400">
              Made with pride in Erode, Tamil Nadu
            </span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors border border-slate-800 flex items-center gap-1"
              aria-label="Back to Top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
