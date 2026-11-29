'use client';

import React, { useEffect } from 'react';
import { ProjectKit } from '@/data/projects';

interface KitModalProps {
  project: ProjectKit | null;
  onClose: () => void;
}

export default function KitModal({ project, onClose }: KitModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const stdMsg = encodeURIComponent(
    `Hi SparkNexz! I want the *Standard Kit (₹1,999)* for ${project.id}: ${project.title}.`
  );
  const proMsg = encodeURIComponent(
    `Hi SparkNexz! I want the *Pro AnyDesk Setup Kit (₹3,999)* for ${project.id}: ${project.title}.`
  );

  return (
    <div
      id="kitModal"
      className="fixed inset-0 z-50 bg-obsidian/70 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-up"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 border border-hairline shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 pb-4 border-b border-hairline">
          <div>
            <span
              id="modalProjDomain"
              className="px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold uppercase bg-cobalt-soft text-cobalt"
            >
              {project.domainLabel} • {project.id}
            </span>
            <h3
              id="modalProjTitle"
              className="font-display font-extrabold text-lg sm:text-xl text-obsidian mt-1.5"
            >
              {project.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-stone-400 hover:text-obsidian hover:bg-alabaster transition-colors"
            aria-label="Close modal"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <p id="modalProjDesc" className="text-xs text-stone-600 mt-3 leading-relaxed">
          {project.desc}
        </p>

        {/* ZIP Bundle Folder Tree */}
        <div className="mt-4 bg-obsidian text-stone-200 rounded-2xl p-4 font-mono text-xs space-y-1.5 border border-stone-800">
          <div className="text-azure-light font-bold mb-1">📦 SparkNexz_Project_Bundle.zip</div>
          <div className="pl-3 text-emerald-300">
            ├── 📁 /source_code <span className="text-stone-400">(Clean frontend + backend)</span>
          </div>
          <div className="pl-3 text-sky-300">
            ├── 📁 /database <span className="text-stone-400">(SQL / JSON schema &amp; sample data)</span>
          </div>
          <div className="pl-3 text-indigo-300">├── 📄 IEEE_Base_Report_60Pages.docx</div>
          <div className="pl-3 text-cyan-300">├── 📊 Review_1_2_3_Presentation.pptx</div>
          <div className="pl-3 text-purple-300">├── 🖼️ Architecture_UML_DFD_ER.png</div>
          <div className="pl-3 text-teal-300">└── 🎯 Viva_15_Questions_CheatSheet.pdf</div>
        </div>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <a
            id="modalOrderStd"
            href={`https://wa.me/919344110269?text=${stdMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="py-3.5 px-4 rounded-xl bg-alabaster hover:bg-stone-200 border border-hairline text-obsidian text-xs font-bold text-center transition-colors"
          >
            Order Standard (₹1,999)
          </a>
          <a
            id="modalOrderPro"
            href={`https://wa.me/919344110269?text=${proMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="py-3.5 px-4 rounded-xl bg-cobalt hover:bg-cobalt-dark text-white text-xs font-bold text-center shadow-sm transition-colors"
          >
            Order Pro + AnyDesk (₹3,999)
          </a>
        </div>
      </div>
    </div>
  );
}
