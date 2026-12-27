'use client';

import React, { useState } from 'react';
import { BookOpen, Code2, Rocket, CheckCircle2, Terminal } from 'lucide-react';

interface StageItem {
  id: 'learn' | 'build' | 'deploy';
  step: string;
  label: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  accentClass: string;
  badgeClass: string;
  codeSnippet: string[];
  metrics: { label: string; value: string }[];
}

const stages: StageItem[] = [
  {
    id: 'learn',
    step: '01',
    label: 'Learn',
    title: 'Interactive Skill Foundations',
    subtitle: 'Structured roadmaps & hands-on challenges via SparkNexz Academy and SkillQuest.',
    icon: BookOpen,
    accentClass: 'text-cyan',
    badgeClass: 'bg-cyan/10 border-cyan/30 text-cyan',
    codeSnippet: [
      '// module: react-fundamentals/04',
      'const Roadmap = ["HTML", "CSS", "JS", "React", "Git"];',
      'export function completeChallenge(taskId: string) {',
      '  return verifyOutput(taskId, { mode: "practical" });',
      '}',
    ],
    metrics: [
      { label: 'Track', value: 'SkillQuest + Academy' },
      { label: 'Approach', value: 'Task-Driven' },
    ],
  },
  {
    id: 'build',
    step: '02',
    label: 'Build',
    title: 'Architecture & Real Codebases',
    subtitle: 'Production-grade project kits, clean APIs, and modular full-stack systems.',
    icon: Code2,
    accentClass: 'text-violet',
    badgeClass: 'bg-violet/10 border-violet/30 text-violet',
    codeSnippet: [
      '// kit: KIT-07 VeriCred Merkle Engine',
      'const root = buildMerkleRoot(credentials);',
      'const signature = signECDSA_P256(root, issuerKey);',
      'assert(verifyProof(leaf, proof, root) === true);',
    ],
    metrics: [
      { label: 'Stack', value: 'Next.js • Node • Python' },
      { label: 'Standard', value: 'Clean Typed Code' },
    ],
  },
  {
    id: 'deploy',
    step: '03',
    label: 'Deploy',
    title: 'Production Cloud & Support',
    subtitle: 'Edge-hosted business websites, custom software, and institutional platforms.',
    icon: Rocket,
    accentClass: 'text-success',
    badgeClass: 'bg-success/10 border-success/30 text-success',
    codeSnippet: [
      '$ next build && deploy --edge',
      '✓ TypeScript & ESLint verified',
      '✓ SEO metadata, sitemap & OpenGraph active',
      '✓ Live at https://www.sparknexz.in',
    ],
    metrics: [
      { label: 'Delivery', value: 'Production Ready' },
      { label: 'Focus', value: 'Speed & Reliability' },
    ],
  },
];

export default function LearnBuildDeployVisual() {
  const [activeId, setActiveId] = useState<'learn' | 'build' | 'deploy'>('learn');
  const activeStage = stages.find((s) => s.id === activeId) || stages[0];

  return (
    <div className="rounded-2xl bg-surface border border-subtle shadow-2xl overflow-hidden">
      {/* Top Pipeline Bar */}
      <div className="px-4 sm:px-5 py-3.5 bg-void/70 border-b border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-cyan shrink-0" aria-hidden="true" />
          <span className="font-mono text-xs text-muted">
            sparknexz-pipeline.ts
          </span>
        </div>
        <div className="grid grid-cols-3 sm:flex items-center gap-1.5 w-full sm:w-auto">
          {stages.map((stage) => {
            const Icon = stage.icon;
            const isActive = stage.id === activeId;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveId(stage.id)}
                className={`inline-flex items-center justify-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-lg font-mono text-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan ${
                  isActive
                    ? 'bg-surface text-ink border border-strong'
                    : 'text-muted hover:text-ink hover:bg-surface/60 border border-transparent'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? stage.accentClass : ''}`} />
                <span>{stage.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Stage Content */}
      <div className="p-5 sm:p-6 space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border font-mono text-[11px] uppercase tracking-wider ${activeStage.badgeClass}`}
            >
              Stage {activeStage.step} • {activeStage.label}
            </span>
            <h3 className="font-display font-semibold text-lg sm:text-xl text-ink mt-3">
              {activeStage.title}
            </h3>
            <p className="text-xs sm:text-sm text-muted mt-1 leading-relaxed">
              {activeStage.subtitle}
            </p>
          </div>
        </div>

        {/* Code / Execution Window */}
        <div className="rounded-xl bg-void border border-subtle p-4 font-mono text-xs leading-relaxed overflow-x-auto">
          {activeStage.codeSnippet.map((line, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <span className="text-muted/40 select-none w-4 text-right shrink-0">
                {idx + 1}
              </span>
              <span
                className={
                  line.startsWith('✓')
                    ? 'text-success'
                    : line.startsWith('//') || line.startsWith('$')
                      ? 'text-muted'
                      : 'text-ink/90'
                }
              >
                {line}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom Status Row */}
        <div className="grid grid-cols-2 gap-3 pt-1">
          {activeStage.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl bg-void/60 border border-subtle px-3.5 py-2.5"
            >
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                {m.label}
              </p>
              <p className="text-xs sm:text-sm font-medium text-ink mt-0.5 flex items-center gap-1.5">
                <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${activeStage.accentClass}`} />
                <span className="truncate">{m.value}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
