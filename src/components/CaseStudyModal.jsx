import React from 'react';
import { 
  X, 
  ExternalLink, 
  CheckCircle2, 
  Cpu, 
  ArrowRight, 
  TrendingUp, 
  ShieldAlert, 
  Lightbulb, 
  MessageSquare,
  Building,
  Check
} from 'lucide-react';

export default function CaseStudyModal({ caseStudy, onClose }) {
  if (!caseStudy) return null;

  const whatsappUrl = `https://wa.me/919344110269?text=${encodeURIComponent(caseStudy.demoMessage)}`;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      
      {/* Background click to dismiss */}
      <div className="fixed inset-0" onClick={onClose}></div>

      {/* Modal Dialog Card */}
      <div className="relative bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 z-10">
        
        {/* Sticky Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-slate-200 flex items-center justify-between z-20">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-orange">
              {caseStudy.category}
            </span>
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
              {caseStudy.title}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
            aria-label="Close Case Study Details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8">
          
          {/* Client Type & Overview */}
          <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-100 flex items-start gap-3">
            <Building className="w-5 h-5 text-brand-blue flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-brand-blue uppercase tracking-wide">Client Profile</div>
              <div className="text-sm font-semibold text-slate-800">{caseStudy.clientType}</div>
              <div className="text-xs text-slate-600 mt-1 italic">{caseStudy.tagline}</div>
            </div>
          </div>

          {/* Key Result Metrics Grid */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-emerald-600" />
              <span>Verified Deployment Outcomes</span>
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {caseStudy.keyResults.map((kr, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 text-center">
                  <div className="text-xl sm:text-2xl font-black text-brand-blue">{kr.metric}</div>
                  <div className="text-[11px] font-medium text-slate-600 mt-1 leading-tight">{kr.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Problem vs Solution Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* The Problem */}
            <div className="p-5 rounded-xl bg-red-50/50 border border-red-100 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-700">
                <ShieldAlert className="w-4 h-4 text-red-600" />
                <span>The Operational Challenge</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {caseStudy.problem}
              </p>
            </div>

            {/* The Solution */}
            <div className="p-5 rounded-xl bg-emerald-50/50 border border-emerald-100 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-800">
                <Lightbulb className="w-4 h-4 text-emerald-600" />
                <span>SparkNexz Architecture Solution</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {caseStudy.solution}
              </p>
            </div>

          </div>

          {/* Key Architecture Features */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              System Capabilities & Workflows
            </h4>
            <div className="space-y-2.5">
              {caseStudy.features.map((feat, fIdx) => (
                <div key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack Badges */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-slate-500" />
              <span>Technology Stack Deployed</span>
            </h4>
            <div className="flex flex-wrap gap-2">
              {caseStudy.techStack.map((tech, tIdx) => (
                <span
                  key={tIdx}
                  className="px-3 py-1 rounded-lg text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Footer with Actions */}
        <div className="sticky bottom-0 bg-slate-50 px-6 py-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 z-20">
          <div className="text-xs text-slate-500 text-center sm:text-left">
            Want a similar solution customized for your business in Tamil Nadu?
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="w-1/2 sm:w-auto px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-200/60 rounded-xl transition-colors"
            >
              Close
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-1/2 sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-brand-blue hover:bg-brand-blue-hover rounded-xl shadow-sm transition-all"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Request Live Demo</span>
            </a>
          </div>
        </div>

      </div>

    </div>
  );
}
