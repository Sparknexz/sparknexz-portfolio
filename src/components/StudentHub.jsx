import React, { useState } from 'react';
import { studentProjectsData, studentFaqs } from '../data/studentProjectsData';
import ProjectModal from './ProjectModal';
import { 
  GraduationCap, 
  Search, 
  Sparkles, 
  CheckCircle2, 
  Monitor, 
  FileText, 
  Download, 
  MessageCircle, 
  Layers, 
  ChevronDown,
  Info,
  ExternalLink,
  Laptop
} from 'lucide-react';

export default function StudentHub() {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModalProject, setActiveModalProject] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);

  const tabs = [
    { id: 'all', label: 'All (10)' },
    { id: 'ai-ds', label: 'AI & Data Science (4)' },
    { id: 'fullstack-web', label: 'Full-Stack Web (4)' },
    { id: 'cyber-cloud', label: 'Cybersecurity & Cloud (2)' },
  ];

  const filteredProjects = studentProjectsData.filter((proj) => {
    const matchesTab = activeTab === 'all' || proj.shortCategory === activeTab;
    const matchesSearch = 
      proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.techStack.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesTab && matchesSearch;
  });

  const getWhatsappOrderUrl = (project) => {
    const msg = `Hi SparkNexz (@spark_nexz), I want to order the Final Year Project Kit for "${project.title}". Please guide me on payment and file access.`;
    return `https://wa.me/919344110269?text=${encodeURIComponent(msg)}`;
  };

  return (
    <section id="student-hub" className="py-20 bg-slate-50 border-t-2 border-orange-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-orange-100 text-brand-orange border border-orange-200">
            <GraduationCap className="w-4 h-4 text-brand-orange" />
            <span>Academic Excellence Hub • Instagram @spark_nexz</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            SparkNexz Academic Hub: Ready-to-Submit Final Year Projects
          </h2>

          <p className="text-base sm:text-lg text-slate-600">
            Built for <strong className="text-slate-900 font-semibold">CSE, IT, BCA & MCA students</strong>. Includes complete source code, IEEE/college documentation, PPT, and <strong className="text-brand-orange font-semibold">1-on-1 AnyDesk local laptop setup</strong> so your viva demo runs flawlessly.
          </p>
        </div>

        {/* Value Proposition Strip */}
        <div className="mb-10 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-5xl mx-auto">
          <div className="p-3 rounded-xl bg-white border border-slate-200 text-center shadow-2xs">
            <div className="text-base font-black text-brand-orange">100%</div>
            <div className="text-[11px] font-semibold text-slate-600">Error-Free Source Code</div>
          </div>
          <div className="p-3 rounded-xl bg-white border border-slate-200 text-center shadow-2xs">
            <div className="text-base font-black text-brand-blue">60–80 Pages</div>
            <div className="text-[11px] font-semibold text-slate-600">IEEE Format Documentation</div>
          </div>
          <div className="p-3 rounded-xl bg-white border border-slate-200 text-center shadow-2xs">
            <div className="text-base font-black text-emerald-600">AnyDesk</div>
            <div className="text-[11px] font-semibold text-slate-600">1-on-1 Laptop Installation</div>
          </div>
          <div className="p-3 rounded-xl bg-white border border-slate-200 text-center shadow-2xs">
            <div className="text-base font-black text-purple-600">10 Mins</div>
            <div className="text-[11px] font-semibold text-slate-600">Instant Drive Access</div>
          </div>
        </div>

        {/* Filter Controls: Category Tabs & Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white rounded-xl border border-slate-200 shadow-2xs w-full md:w-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeTab === tab.id
                    ? 'bg-brand-orange text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects by tech (e.g. Python, React)..."
              className="w-full pl-9 pr-4 py-2 text-xs font-medium rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange shadow-2xs"
            />
          </div>

        </div>

        {/* Compact 2-Column Grid of 10 Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs hover:shadow-lg transition-all duration-300 p-6 sm:p-7 flex flex-col justify-between group"
            >
              <div>
                {/* Header: Category Badge + IEEE Ref */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-orange-50 text-brand-orange border border-orange-200">
                    {project.category}
                  </span>
                  <span className="text-[11px] font-medium text-slate-400">
                    {project.ieeeRef}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-brand-orange transition-colors tracking-tight mb-2">
                  {project.title}
                </h3>

                {/* Summary */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4 line-clamp-3">
                  {project.summary}
                </p>

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.techStack.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 text-slate-600 border border-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Deliverables snippet */}
                <div className="text-xs text-slate-500 bg-slate-50 p-2.5 rounded-lg border border-slate-100 mb-5">
                  <strong className="text-slate-800">Kit includes: </strong>
                  Source Code, 60+ Page Report (.docx/.pdf), PPT & Viva Guide.
                </div>
              </div>

              {/* Pricing & Order Actions Row */}
              <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-baseline gap-2">
                    <div className="text-lg font-black text-slate-900">
                      {project.standardPrice}
                      <span className="text-[10px] font-normal text-slate-400 ml-1">Standard</span>
                    </div>
                    <span className="text-slate-300">•</span>
                    <div className="text-sm font-bold text-brand-orange">
                      {project.proPrice}
                      <span className="text-[10px] font-normal text-brand-orange/80 ml-1">with AnyDesk</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    Same Day Delivery
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setActiveModalProject(project)}
                    className="w-full py-2 px-2.5 text-xs font-bold text-slate-700 hover:text-brand-blue bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors text-center truncate"
                  >
                    View Details
                  </button>

                  <a
                    href={getWhatsappOrderUrl(project)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-2.5 text-xs font-bold text-white bg-brand-orange hover:bg-brand-orange-hover rounded-lg shadow-2xs transition-all duration-200 truncate"
                  >
                    <MessageCircle className="w-3.5 h-3.5 flex-shrink-0" />
                    <span>Order on WhatsApp</span>
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Academic FAQs Accordion */}
        <div className="mt-16 max-w-3xl mx-auto">
          <div className="text-center mb-6">
            <h3 className="text-xl font-bold text-slate-900 tracking-tight">
              Student Project Kit Frequently Asked Questions
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Have doubts about documentation formatting, college review deadlines, or viva?
            </p>
          </div>

          <div className="space-y-2.5">
            {studentFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-4 text-left text-xs sm:text-sm font-bold text-slate-800 hover:text-brand-orange transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 transition-transform duration-200 flex-shrink-0 ml-2 ${
                        isOpen ? 'rotate-180 text-brand-orange' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 pt-1 text-xs text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Project Modal Dialog */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
}
