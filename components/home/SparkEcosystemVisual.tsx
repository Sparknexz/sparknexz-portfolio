'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { BookOpen, Code2, Rocket, Terminal, CheckCircle2 } from 'lucide-react';

type StageId = 'learn' | 'build' | 'deploy';

interface EcosystemStage {
  id: StageId;
  step: string;
  label: string;
  division: string;
  title: string;
  summary: string;
  icon: React.ComponentType<{ className?: string }>;
  colorHex: string;
  accentText: string;
  badgeClass: string;
  codeLines: string[];
  outputLabel: string;
  outputValue: string;
}

const stages: EcosystemStage[] = [
  {
    id: 'learn',
    step: '01',
    label: 'Learn',
    division: 'SparkNexz Academy',
    title: 'SkillQuest & Structured Roadmaps',
    summary: 'Master HTML, CSS, JavaScript, React & Full-Stack through hands-on coding tasks.',
    icon: BookOpen,
    colorHex: '#00D9FF',
    accentText: 'text-cyan',
    badgeClass: 'bg-cyan/10 border-cyan/30 text-cyan',
    codeLines: [
      'const track = ["HTML", "CSS", "JS", "React"];',
      'await skillQuest.completeTask("dom-filter-ui");',
      '// ✓ Practical assessment verified',
    ],
    outputLabel: 'Platform',
    outputValue: 'SkillQuest Interactive',
  },
  {
    id: 'build',
    step: '02',
    label: 'Build',
    division: 'SparkNexz Project Store',
    title: 'Real Architectures & Project Kits',
    summary: 'Apply concepts to full-stack systems like VeriCred (ECDSA P-256 & Merkle Trees).',
    icon: Code2,
    colorHex: '#8B5CF6',
    accentText: 'text-violet',
    badgeClass: 'bg-violet/10 border-violet/30 text-violet',
    codeLines: [
      'const merkleRoot = computeRFC9162Root(claims);',
      'const sig = signECDSA_P256(merkleRoot, issuerKey);',
      '// ✓ Kit-07 VeriCred build compiled',
    ],
    outputLabel: 'Architecture',
    outputValue: 'React • Node • SQLite3',
  },
  {
    id: 'deploy',
    step: '03',
    label: 'Deploy',
    division: 'SparkNexz Software Studio',
    title: 'Production Software & Business Systems',
    summary: 'Launch high-speed websites, e-commerce storefronts, and institutional portals.',
    icon: Rocket,
    colorHex: '#10B981',
    accentText: 'text-success',
    badgeClass: 'bg-success/10 border-success/30 text-success',
    codeLines: [
      '$ next build && vercel deploy --prod',
      '✓ Edge SSL, SEO & responsive UI live',
      '// → Serving clients & institutions',
    ],
    outputLabel: 'Live Status',
    outputValue: 'Production Edge',
  },
];

export default function SparkEcosystemVisual() {
  const [activeId, setActiveId] = useState<StageId>('learn');
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const shouldReduceMotion = useReducedMotion();

  const activeStage = stages.find((s) => s.id === activeId) || stages[0];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: ny * -4, y: nx * 4 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={
        shouldReduceMotion
          ? undefined
          : {
              rotateX: tilt.x,
              rotateY: tilt.y,
            }
      }
      transition={{ type: 'spring', stiffness: 220, damping: 24 }}
      style={{ transformPerspective: 1000 }}
      className="relative rounded-2xl bg-surface/90 border border-white/[0.1] shadow-[0_24px_80px_rgba(0,0,0,0.55)] overflow-hidden"
    >
      {/* Top Ecosystem Graph SVG */}
      <div className="relative px-4 sm:px-6 pt-5 pb-4 bg-void/70 border-b border-subtle">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5 text-cyan shrink-0" aria-hidden="true" />
            <span className="font-mono text-[11px] text-muted">
              sparknexz.ecosystem
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
            Interactive Flow
          </span>
        </div>

        {/* Connected Ecosystem Nodes */}
        <svg
          viewBox="0 0 480 88"
          className="w-full h-auto block select-none"
          aria-hidden="true"
        >
          {/* Base Connector Lines */}
          <line
            x1="80"
            y1="44"
            x2="240"
            y2="44"
            stroke="rgba(248,250,252,0.12)"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <line
            x1="240"
            y1="44"
            x2="400"
            y2="44"
            stroke="rgba(248,250,252,0.12)"
            strokeWidth="2"
            strokeDasharray="4 4"
          />

          {/* Active Highlighted Path */}
          <motion.line
            x1="80"
            y1="44"
            x2={activeId === 'learn' ? 80 : activeId === 'build' ? 240 : 400}
            y2="44"
            stroke={activeStage.colorHex}
            strokeWidth="2.5"
            initial={false}
            animate={{
              x2: activeId === 'learn' ? 80 : activeId === 'build' ? 240 : 400,
            }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          />

          {/* Stage Nodes */}
          {[
            { id: 'learn' as StageId, cx: 80, label: '01 LEARN', color: '#00D9FF' },
            { id: 'build' as StageId, cx: 240, label: '02 BUILD', color: '#8B5CF6' },
            { id: 'deploy' as StageId, cx: 400, label: '03 DEPLOY', color: '#10B981' },
          ].map((node) => {
            const isSelected = node.id === activeId;
            return (
              <g key={node.id}>
                {isSelected && (
                  <circle
                    cx={node.cx}
                    cy="44"
                    r="24"
                    fill={node.color}
                    fillOpacity="0.14"
                  />
                )}
                <circle
                  cx={node.cx}
                  cy="44"
                  r="14"
                  fill="#080F1E"
                  stroke={isSelected ? node.color : 'rgba(248,250,252,0.22)'}
                  strokeWidth={isSelected ? '2.5' : '1.5'}
                />
                <circle
                  cx={node.cx}
                  cy="44"
                  r="4.5"
                  fill={isSelected ? node.color : 'rgba(148,163,184,0.5)'}
                />
                <text
                  x={node.cx}
                  y="78"
                  textAnchor="middle"
                  fill={isSelected ? '#F8FAFC' : '#94A3B8'}
                  fontSize="10"
                  fontFamily="monospace"
                  fontWeight={isSelected ? '700' : '500'}
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Interactive Stage Selector Tabs */}
        <div className="grid grid-cols-3 gap-1.5 mt-3">
          {stages.map((stage) => {
            const Icon = stage.icon;
            const isActive = stage.id === activeId;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveId(stage.id)}
                className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg font-mono text-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan ${
                  isActive
                    ? 'bg-surface text-ink border border-strong'
                    : 'bg-void/50 text-muted hover:text-ink border border-subtle'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? stage.accentText : ''}`} />
                <span>{stage.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Stage Details & Live Code Readout */}
      <div className="p-5 sm:p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-md border font-mono text-[11px] uppercase tracking-wider ${activeStage.badgeClass}`}
              >
                {activeStage.division}
              </span>
              <span className="font-mono text-[11px] text-muted flex items-center gap-1.5">
                <CheckCircle2 className={`w-3.5 h-3.5 ${activeStage.accentText}`} />
                <span>{activeStage.outputValue}</span>
              </span>
            </div>

            <div>
              <h2 className="font-display font-semibold text-lg sm:text-xl text-ink">
                {activeStage.title}
              </h2>
              <p className="text-xs sm:text-sm text-muted mt-1 leading-relaxed">
                {activeStage.summary}
              </p>
            </div>

            <div className="rounded-xl bg-void border border-subtle p-3.5 sm:p-4 font-mono text-xs leading-relaxed overflow-x-auto">
              {activeStage.codeLines.map((line, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="text-muted/40 select-none w-3 text-right shrink-0">
                    {i + 1}
                  </span>
                  <span
                    className={
                      line.startsWith('//')
                        ? 'text-success'
                        : line.startsWith('$')
                          ? 'text-cyan'
                          : 'text-ink/90'
                    }
                  >
                    {line}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
