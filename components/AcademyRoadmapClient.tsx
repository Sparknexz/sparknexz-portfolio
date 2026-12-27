'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ExternalLink, CheckCircle2, Clock, Code2, ClipboardCheck, Gamepad2 } from 'lucide-react';
import { academyCourses, SKILLQUEST_URL } from '@/data/academy';

const roadmapStages = [
  { key: 'HTML Fundamentals', short: 'HTML', courseId: 'COURSE-01' },
  { key: 'CSS and Responsive Design', short: 'CSS', courseId: 'COURSE-02' },
  { key: 'JavaScript', short: 'JavaScript', courseId: 'COURSE-03' },
  { key: 'React Development', short: 'React', courseId: 'COURSE-04' },
  { key: 'Full-Stack Development', short: 'Full Stack', courseId: 'COURSE-06' },
];

export default function AcademyRoadmapClient() {
  const [selectedId, setSelectedId] = useState<string>('COURSE-01');
  const shouldReduceMotion = useReducedMotion();

  const activeCourse =
    academyCourses.find((c) => c.id === selectedId) || academyCourses[0];
  const isAvailable = activeCourse.status === 'Available on SkillQuest';

  return (
    <div className="rounded-2xl bg-surface/85 border border-subtle p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-wider text-cyan">
            Interactive Learning Path
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink mt-1">
            HTML → CSS → JavaScript → React → Full Stack
          </h2>
        </div>
        <span className="font-mono text-xs text-muted">
          Click any stage to inspect tasks &amp; status
        </span>
      </div>

      {/* Connected Stage Nodes */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
        {roadmapStages.map((stage, idx) => {
          const course = academyCourses.find((c) => c.id === stage.courseId);
          const isSelected = selectedId === stage.courseId;
          const live = course?.status === 'Available on SkillQuest';

          return (
            <button
              key={stage.courseId}
              type="button"
              onClick={() => setSelectedId(stage.courseId)}
              className={`text-left p-3.5 rounded-xl border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan ${
                isSelected
                  ? 'bg-void border-cyan text-ink'
                  : 'bg-void/50 border-subtle text-muted hover:text-ink hover:border-strong'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-[10px] text-cyan">0{idx + 1}</span>
                <span
                  className={`w-2 h-2 rounded-full ${
                    live ? 'bg-success' : 'bg-violet'
                  }`}
                />
              </div>
              <p className="font-display font-semibold text-sm sm:text-base mt-1">
                {stage.short}
              </p>
              <p className="font-mono text-[10px] mt-0.5 text-muted">
                {live ? 'Available' : 'Coming Soon'}
              </p>
            </button>
          );
        })}
      </div>

      {/* Selected Stage Details */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCourse.id}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: 0.18 }}
          className="rounded-xl bg-void border border-subtle p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs text-muted">
                {activeCourse.roadmapStep} • {activeCourse.level}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md border font-mono text-[11px] ${
                  isAvailable
                    ? 'bg-success/10 text-success border-success/30'
                    : 'bg-violet/10 text-violet border-violet/30'
                }`}
              >
                {isAvailable ? (
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{activeCourse.status}</span>
              </span>
            </div>

            <div>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-ink">
                {activeCourse.title}
              </h3>
              <p className="text-sm text-muted mt-1.5 leading-relaxed">
                {activeCourse.summary}
              </p>
            </div>

            <ul className="space-y-1.5 text-xs sm:text-sm text-ink/90">
              {activeCourse.topics.map((t) => (
                <li key={t} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan mt-1.5 shrink-0" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <div className="rounded-xl bg-surface/70 border border-subtle p-4 space-y-1">
              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-cyan">
                <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Practical Task</span>
              </div>
              <p className="text-xs sm:text-sm text-ink/90">
                {activeCourse.practicalTask}
              </p>
            </div>

            <div className="rounded-xl bg-surface/70 border border-subtle p-4 space-y-1">
              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-violet">
                <Gamepad2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Gamified &amp; Assessment Flow</span>
              </div>
              <p className="text-xs text-muted">
                Hands-on checkpoints, interactive challenges on SkillQuest, and project evaluation for completion certificates.
              </p>
            </div>

            <div className="pt-1 flex flex-wrap gap-2.5">
              {isAvailable ? (
                <a
                  href={SKILLQUEST_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-cyan hover:bg-white text-void text-xs font-semibold transition-colors"
                >
                  <span>Practice on SkillQuest</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  href="/contact?track=Academy+Courses"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-surface border border-subtle hover:border-strong text-ink text-xs font-medium transition-colors"
                >
                  <ClipboardCheck className="w-3.5 h-3.5 text-violet" aria-hidden="true" />
                  <span>Request Early Access</span>
                </Link>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
