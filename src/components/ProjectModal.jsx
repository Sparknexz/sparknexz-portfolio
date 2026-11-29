import React from 'react';
import { 
  X, 
  Check, 
  Cpu, 
  BookOpen, 
  Laptop, 
  MessageCircle, 
  CheckCircle2, 
  Layers, 
  FileText, 
  FileSpreadsheet,
  MonitorCheck
} from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  const standardMsg = `Hi SparkNexz, I want to order the Standard Kit (₹1,999) for "${project.title}". Please send payment details and Drive link.`;
  const proMsg = `Hi SparkNexz, I want to order the Pro Setup with 1-on-1 AnyDesk (₹3,999) for "${project.title}". Please schedule the setup.`;

  const standardUrl = `https://wa.me/919344110269?text=${encodeURIComponent(standardMsg)}`;
  const proUrl = `https://wa.me/919344110269?text=${encodeURIComponent(proMsg)}`;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      
      {/* Background click to dismiss */}
      <div className="fixed inset-0" onClick={onClose}></div>

      {/* Modal Dialog Card */}
      <div className="relative bg-white rounded-2xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 z-10">
        
        {/* Sticky Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-slate-200 flex items-center justify-between z-20">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-orange">
                {project.category}
              </span>
              <span className="text-slate-300">•</span>
              <span className="text-xs font-semibold text-slate-500">
                {project.ieeeRef}
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight mt-0.5">
              {project.title}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
            aria-label="Close Project Details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          
          {/* Abstract / Project Overview */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-brand-blue" />
              <span>Project Summary & Problem Addressed</span>
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {project.summary}
            </p>
          </div>

          {/* Core Modules Breakdown */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-slate-500" />
              <span>Key Architectural Modules</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.modules.map((mod, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-blue-50/50 border border-blue-100/70 text-xs sm:text-sm text-slate-700 flex items-start gap-2">
                  <div className="w-4 h-4 rounded-full bg-blue-100 text-brand-blue flex items-center justify-center flex-shrink-0 mt-0.5 font-bold text-[10px]">
                    {idx + 1}
                  </div>
                  <span>{mod}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack Badges */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-slate-500" />
              <span>Technologies & Libraries</span>
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech, tIdx) => (
                <span
                  key={tIdx}
                  className="px-3 py-1 rounded-lg text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Two Plan Options: Standard vs Pro AnyDesk Setup */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Choose Your Package Option
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Standard Option */}
              <div className="p-4 rounded-xl border border-slate-200 bg-white flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Standard Kit</span>
                    <span className="text-xl font-black text-slate-900">{project.standardPrice}</span>
                  </div>
                  <p className="text-xs text-slate-600 mb-3">
                    Instant Google Drive link with complete source code and documentation.
                  </p>
                  <ul className="text-xs text-slate-600 space-y-1.5 mb-4">
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                      <span>Full Working Source Code</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                      <span>60–80 Page IEEE Docx & PDF</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                      <span>Project Presentation PPT</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                      <span>Viva Voice Q&A Guide</span>
                    </li>
                  </ul>
                </div>

                <a
                  href={standardUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center py-2 px-3 rounded-lg text-xs font-bold text-brand-blue bg-blue-50 hover:bg-brand-blue hover:text-white transition-colors"
                >
                  Order Standard Kit ({project.standardPrice})
                </a>
              </div>

              {/* Pro AnyDesk Option */}
              <div className="p-4 rounded-xl border-2 border-brand-orange bg-orange-50/30 flex flex-col justify-between relative">
                <span className="absolute -top-2.5 right-4 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-brand-orange text-white">
                  Recommended for Viva
                </span>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-orange">Pro Setup Kit</span>
                    <span className="text-xl font-black text-brand-orange">{project.proPrice}</span>
                  </div>
                  <p className="text-xs text-slate-600 mb-3">
                    Everything in Standard Kit + 1-on-1 founder AnyDesk setup on your personal PC.
                  </p>
                  <ul className="text-xs text-slate-700 space-y-1.5 mb-4 font-medium">
                    <li className="flex items-center gap-1.5">
                      <MonitorCheck className="w-3.5 h-3.5 text-brand-orange flex-shrink-0" />
                      <span>1-on-1 AnyDesk Local Laptop Setup</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                      <span>Environment & Libraries configuration</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                      <span>Live zero-error demo test run</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                      <span>15-min code explanation for your guide</span>
                    </li>
                  </ul>
                </div>

                <a
                  href={proUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center py-2 px-3 rounded-lg text-xs font-bold text-white bg-brand-orange hover:bg-brand-orange-hover shadow-sm transition-colors"
                >
                  Book Pro Setup ({project.proPrice})
                </a>
              </div>

            </div>

          </div>

        </div>

        {/* Modal Footer */}
        <div className="sticky bottom-0 bg-slate-50 px-6 py-4 border-t border-slate-200 flex items-center justify-between gap-3 z-20">
          <span className="text-xs text-slate-500">
            Instagram: <strong className="text-slate-800">@spark_nexz</strong> • Instant Support on WhatsApp
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-200/60 rounded-lg transition-colors"
          >
            Close
          </button>
        </div>

      </div>

    </div>
  );
}
