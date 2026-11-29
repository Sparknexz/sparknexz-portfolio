import React, { useState, useEffect } from 'react';
import Logo from './Logo';
import { 
  ShieldCheck, 
  Menu, 
  X, 
  MessageSquare, 
  Briefcase, 
  GraduationCap, 
  ExternalLink,
  ChevronRight,
  PhoneCall
} from 'lucide-react';

export default function Navbar({ audienceMode, setAudienceMode }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Web Solutions', href: '#solutions' },
    { name: 'Client Work', href: '#work' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Student Projects', href: '#student-hub', highlight: true },
    { name: 'Process', href: '#process' },
  ];

  const consultationWhatsappUrl = "https://wa.me/919344110269?text=Hi%20SparkNexz,%20I%20would%20like%20to%20discuss%20a%20web%20project%20for%20my%20business.";

  return (
    <header 
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100 py-3' 
          : 'bg-white border-b border-slate-100 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Left: Brand Logo + MSME Gold Badge */}
          <div className="flex items-center gap-3">
            <a href="#" className="flex items-center">
              <Logo size="default" showTagline={false} />
            </a>

            {/* Gold Pill Badge: MSME Verified */}
            <div 
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-brand-gold-bg text-brand-gold-text border border-brand-gold-border shadow-xs whitespace-nowrap"
              title="Registered MSME under Government of India: UDYAM-TN-07-0162855"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
              <span>MSME Verified</span>
            </div>
          </div>

          {/* Center Navigation Links (Desktop) */}
          <nav className="hidden xl:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`px-2.5 py-1.5 text-xs xl:text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                  link.highlight
                    ? 'text-brand-orange hover:bg-orange-50 font-semibold flex items-center gap-1'
                    : 'text-slate-600 hover:text-brand-blue hover:bg-slate-50'
                }`}
              >
                {link.name}
                {link.highlight && (
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-pulse"></span>
                )}
              </a>
            ))}
          </nav>

          {/* Right Actions: Audience Toggle + Consultation CTA */}
          <div className="hidden md:flex items-center gap-2 xl:gap-3">
            
            {/* Quick Audience Mini-Toggle */}
            <div className="bg-slate-100 p-1 rounded-lg flex items-center text-xs font-semibold border border-slate-200 whitespace-nowrap">
              <button
                onClick={() => setAudienceMode('business')}
                className={`flex items-center gap-1 px-2 xl:px-2.5 py-1 rounded-md transition-all whitespace-nowrap ${
                  audienceMode === 'business'
                    ? 'bg-white text-brand-blue shadow-xs font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="View Business & Enterprise Web Services"
              >
                <Briefcase className="w-3 h-3 text-brand-blue" />
                <span>Business</span>
              </button>
              <button
                onClick={() => setAudienceMode('student')}
                className={`flex items-center gap-1 px-2 xl:px-2.5 py-1 rounded-md transition-all whitespace-nowrap ${
                  audienceMode === 'student'
                    ? 'bg-brand-orange text-white shadow-xs font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="View Academic Final-Year Projects Hub"
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Student Hub</span>
              </button>
            </div>

            {/* Primary Action Button */}
            <a
              href={consultationWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 xl:px-4 py-2 text-xs xl:text-sm font-semibold text-white bg-brand-blue hover:bg-brand-blue-hover rounded-lg shadow-sm transition-all duration-200 hover:shadow-brand active:scale-[0.98] whitespace-nowrap"
            >
              <MessageSquare className="w-3.5 h-3.5 text-white flex-shrink-0" />
              <span>Book Consultation</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex xl:hidden items-center gap-2">
            <a
              href={consultationWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-brand-blue hover:bg-blue-50 rounded-lg border border-slate-200"
              aria-label="WhatsApp Contact"
            >
              <MessageSquare className="w-4 h-4 text-brand-blue" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-brand-blue hover:bg-slate-100 rounded-lg transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Audience Banner */}
        <div className="sm:hidden mt-2 pt-2 border-t border-slate-100 flex items-center justify-between">
          <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-gold-text bg-brand-gold-bg px-2 py-0.5 rounded-full border border-brand-gold-border">
            <ShieldCheck className="w-3 h-3 text-amber-600" />
            <span>UDYAM-TN-07-0162855</span>
          </div>

          <div className="flex items-center gap-1 text-xs">
            <button
              onClick={() => setAudienceMode('business')}
              className={`px-2 py-0.5 rounded text-[11px] font-medium ${
                audienceMode === 'business' ? 'bg-brand-blue text-white font-bold' : 'text-slate-600'
              }`}
            >
              Business
            </button>
            <button
              onClick={() => setAudienceMode('student')}
              className={`px-2 py-0.5 rounded text-[11px] font-medium ${
                audienceMode === 'student' ? 'bg-brand-orange text-white font-bold' : 'text-slate-600'
              }`}
            >
              Students
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 shadow-xl">
          <div className="p-1.5 bg-slate-100 rounded-lg grid grid-cols-2 text-xs font-semibold">
            <button
              onClick={() => {
                setAudienceMode('business');
                setMobileMenuOpen(false);
              }}
              className={`py-1.5 rounded-md text-center transition-all ${
                audienceMode === 'business'
                  ? 'bg-brand-blue text-white font-bold shadow-xs'
                  : 'text-slate-600'
              }`}
            >
              🏢 For Businesses
            </button>
            <button
              onClick={() => {
                setAudienceMode('student');
                setMobileMenuOpen(false);
                const el = document.getElementById('student-hub');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`py-1.5 rounded-md text-center transition-all ${
                audienceMode === 'student'
                  ? 'bg-brand-orange text-white font-bold shadow-xs'
                  : 'text-slate-600'
              }`}
            >
              🎓 Student Project Kits
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between py-2.5 text-sm font-medium text-slate-700 hover:text-brand-blue"
              >
                <span className={link.highlight ? 'text-brand-orange font-semibold' : ''}>
                  {link.name}
                </span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </a>
            ))}
          </div>

          <div className="pt-2">
            <a
              href={consultationWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold text-white bg-brand-blue rounded-lg shadow-sm hover:bg-brand-blue-hover"
            >
              <MessageSquare className="w-4 h-4 text-white" />
              <span>Book Free Consultation</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
