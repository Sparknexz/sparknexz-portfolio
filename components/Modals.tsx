'use client';

import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { ProjectKit } from '@/data/projects';

interface KitModalProps {
  project: ProjectKit | null;
  onClose: () => void;
}

export default function KitModal({ project, onClose }: KitModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (project) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      closeBtnRef.current?.focus();
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [project]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  const stdMsg = project
    ? encodeURIComponent(
        `Hi SparkNexz! I want the *Standard Kit (₹1,999)* for ${project.id}: ${project.title}.`
      )
    : '';
  const proMsg = project
    ? encodeURIComponent(
        `Hi SparkNexz! I want the *Pro AnyDesk Setup Kit (₹3,999)* for ${project.id}: ${project.title}.`
      )
    : '';

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          id="kitModal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modalProjTitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[60] bg-void/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="bg-navy rounded-2xl max-w-lg w-full p-6 sm:p-7 border border-strong shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-subtle">
              <div>
                <span
                  id="modalProjDomain"
                  className="font-mono text-[10px] font-bold uppercase tracking-wider text-cyan"
                >
                  {project.domainLabel} • {project.id}
                </span>
                <h3
                  id="modalProjTitle"
                  className="font-display font-bold text-lg sm:text-xl text-ink mt-1.5"
                >
                  {project.title}
                </h3>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl text-muted hover:text-ink hover:bg-surface transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <p id="modalProjDesc" className="text-xs sm:text-sm text-muted mt-3.5 leading-relaxed">
              {project.desc}
            </p>

            {/* ZIP Bundle Folder Tree */}
            <div className="mt-4 bg-void text-ink/90 rounded-xl p-4 font-mono text-xs space-y-1.5 border border-subtle">
              <div className="text-cyan font-bold mb-1">SparkNexz_Project_Bundle.zip</div>
              <div className="pl-3 text-success">
                ├── /source_code <span className="text-muted">(Clean frontend + backend)</span>
              </div>
              <div className="pl-3 text-ink/85">
                ├── /database <span className="text-muted">(SQL / JSON schema &amp; sample data)</span>
              </div>
              <div className="pl-3 text-ink/85">├── IEEE_Base_Report_60Pages.docx</div>
              <div className="pl-3 text-ink/85">├── Review_1_2_3_Presentation.pptx</div>
              <div className="pl-3 text-ink/85">├── Architecture_UML_DFD_ER.png</div>
              <div className="pl-3 text-cyan">└── Viva_15_Questions_CheatSheet.pdf</div>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                id="modalOrderStd"
                href={`https://wa.me/919344110269?text=${stdMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 px-4 rounded-xl bg-surface hover:bg-surface/70 border border-subtle text-ink text-xs font-semibold text-center transition-colors"
              >
                Order Standard (₹1,999)
              </a>
              <a
                id="modalOrderPro"
                href={`https://wa.me/919344110269?text=${proMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 px-4 rounded-xl bg-cyan hover:bg-white text-void text-xs font-semibold text-center transition-colors"
              >
                Order Pro + AnyDesk (₹3,999)
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
