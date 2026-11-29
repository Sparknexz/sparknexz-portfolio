import React, { useState } from 'react';
import { caseStudiesData } from '../data/caseStudiesData';
import CaseStudyModal from './CaseStudyModal';
import { 
  TrendingUp, 
  ArrowRight, 
  ExternalLink, 
  MessageSquare, 
  ShieldCheck, 
  Layers,
  Sparkles,
  Cpu
} from 'lucide-react';

export default function Work() {
  const [activeModalStudy, setActiveModalStudy] = useState(null);

  const getWhatsappDemoUrl = (msg) => {
    return `https://wa.me/919344110269?text=${encodeURIComponent(msg)}`;
  };

  return (
    <section id="work" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-orange-100 text-brand-orange border border-orange-200">
            <Sparkles className="w-3.5 h-3.5 text-brand-orange" />
            <span>Proven Engineering Outcomes</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Featured Client Work & Capability Showcase
          </h2>

          <p className="text-base sm:text-lg text-slate-600">
            Real enterprise case studies engineered by SparkNexz for local businesses, clinics, and startups in Western Tamil Nadu and across India.
          </p>
        </div>

        {/* 4 Case Studies Grid (2x2) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {caseStudiesData.map((study, idx) => (
            <div
              key={study.id}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group"
            >
              {/* Card Top Banner */}
              <div className="p-6 sm:p-7 border-b border-slate-100 bg-gradient-to-br from-slate-50 to-white">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="inline-flex items-center text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-100 text-brand-blue border border-blue-200">
                    {study.category}
                  </span>
                  <span className="text-xs font-semibold text-slate-400">
                    Case Study 0{idx + 1}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight group-hover:text-brand-blue transition-colors">
                  {study.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
                  Client Profile: <span className="text-slate-800">{study.clientType}</span>
                </p>
              </div>

              {/* Card Body: Problem & Solution & Key Metrics */}
              <div className="p-6 sm:p-7 space-y-6 flex-grow">
                
                {/* 2 Key Result Highlight Counters */}
                <div className="grid grid-cols-2 gap-3">
                  {study.keyResults.slice(0, 2).map((kr, kIdx) => (
                    <div key={kIdx} className="p-3.5 rounded-xl bg-blue-50/60 border border-blue-100/80">
                      <div className="text-2xl sm:text-3xl font-extrabold text-brand-blue tracking-tight">
                        {kr.metric}
                      </div>
                      <div className="text-xs font-medium text-slate-600 mt-0.5 leading-snug">
                        {kr.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Problem Summary */}
                <div className="space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-rose-600 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                    The Problem
                  </span>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                    {study.problem}
                  </p>
                </div>

                {/* Solution Summary */}
                <div className="space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    The SparkNexz Solution
                  </span>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed line-clamp-2 font-medium">
                    {study.solution}
                  </p>
                </div>

                {/* Tech Stack Pills */}
                <div>
                  <div className="flex flex-wrap gap-1.5">
                    {study.techStack.slice(0, 5).map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-slate-100 text-slate-600 border border-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                    {study.techStack.length > 5 && (
                      <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-slate-100 text-slate-400">
                        +{study.techStack.length - 5} more
                      </span>
                    )}
                  </div>
                </div>

              </div>

              {/* Card Footer: Action Buttons */}
              <div className="p-6 sm:p-7 border-t border-slate-100 bg-slate-50/60 flex flex-col sm:flex-row items-center justify-between gap-3">
                <button
                  onClick={() => setActiveModalStudy(study)}
                  className="w-full sm:w-auto text-xs sm:text-sm font-semibold text-slate-600 hover:text-brand-blue flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg hover:bg-slate-200/50 transition-colors"
                >
                  <span>View Full Architecture</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>

                <a
                  href={getWhatsappDemoUrl(study.demoMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold text-white bg-brand-blue hover:bg-brand-blue-hover rounded-xl shadow-sm transition-all duration-200"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Request Live Demo</span>
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Case Study Modal Dialog */}
      <CaseStudyModal
        caseStudy={activeModalStudy}
        onClose={() => setActiveModalStudy(null)}
      />
    </section>
  );
}
