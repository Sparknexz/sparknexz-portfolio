'use client';

import React from 'react';
import { motion } from 'framer-motion';

export type CapabilityDemoType = 'websites' | 'software' | 'booking' | 'mvp';

/**
 * Detailed illustrative interface demonstrations for SparkNexz service capabilities.
 * Explicitly labeled as illustrative examples (distinct from actual client products).
 */
export default function CapabilityDemoVisual({
  type,
  className = '',
}: {
  type: CapabilityDemoType;
  className?: string;
}) {
  return (
    <div
      className={`relative rounded-2xl bg-navy/85 border border-subtle overflow-hidden p-5 sm:p-7 flex flex-col justify-between shadow-2xl ${className}`}
    >
      <div className="flex items-center justify-between border-b border-subtle pb-3.5 font-mono text-[10px] sm:text-[11px] text-muted">
        <span>ILLUSTRATIVE INTERFACE DEMO</span>
        <span className="text-cyan uppercase">
          {type === 'websites'
            ? 'Responsive Web'
            : type === 'software'
              ? 'Operations Portal'
              : type === 'booking'
                ? 'Booking Engine'
                : 'SaaS Architecture'}
        </span>
      </div>

      {type === 'websites' && (
        <motion.div
          key="demo-websites"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="my-5 grid grid-cols-12 gap-4 items-end"
        >
          {/* Desktop Browser Frame */}
          <div className="col-span-12 sm:col-span-9 rounded-xl bg-void border border-subtle overflow-hidden">
            <div className="px-3.5 py-2 border-b border-subtle flex items-center justify-between text-[10px] font-mono text-muted">
              <div className="flex gap-1.5">
                <span className="w-2 h-2 rounded-full bg-white/20" />
                <span className="w-2 h-2 rounded-full bg-white/20" />
                <span className="w-2 h-2 rounded-full bg-cyan" />
              </div>
              <span>storefront.sparknexz.demo</span>
            </div>
            <div className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-16 h-2 rounded bg-ink/80" />
                <div className="flex gap-2">
                  <span className="w-8 h-1.5 rounded bg-white/20" />
                  <span className="w-8 h-1.5 rounded bg-white/20" />
                  <span className="w-12 h-4 rounded-full bg-cyan/25 border border-cyan/50" />
                </div>
              </div>
              <div className="grid grid-cols-12 gap-3 pt-1">
                <div className="col-span-7 space-y-2">
                  <div className="w-full h-3 rounded bg-ink/90" />
                  <div className="w-4/5 h-3 rounded bg-ink/60" />
                  <div className="w-2/3 h-2 rounded bg-muted/40" />
                  <div className="w-24 h-6 rounded-full bg-cyan mt-2" />
                </div>
                <div className="col-span-5 h-20 rounded-lg bg-gradient-to-br from-electric/30 to-cyan/20 border border-cyan/30" />
              </div>
              <div className="grid grid-cols-3 gap-2 pt-2">
                <div className="h-10 rounded bg-surface/80 border border-subtle p-2">
                  <div className="w-2/3 h-1.5 rounded bg-cyan/60" />
                </div>
                <div className="h-10 rounded bg-surface/80 border border-subtle p-2">
                  <div className="w-2/3 h-1.5 rounded bg-electric/60" />
                </div>
                <div className="h-10 rounded bg-surface/80 border border-subtle p-2">
                  <div className="w-2/3 h-1.5 rounded bg-success/60" />
                </div>
              </div>
            </div>
          </div>

          {/* Responsive Mobile Companion */}
          <div className="hidden sm:flex col-span-3 h-44 rounded-xl bg-void border border-strong p-2.5 flex-col justify-between">
            <div className="w-8 h-1 rounded-full bg-white/20 mx-auto" />
            <div className="space-y-2">
              <div className="w-full h-12 rounded bg-gradient-to-br from-cyan/25 to-electric/20 border border-cyan/30" />
              <div className="w-3/4 h-2 rounded bg-ink/80" />
              <div className="w-1/2 h-1.5 rounded bg-muted/40" />
            </div>
            <div className="w-full h-5 rounded-full bg-cyan" />
          </div>
        </motion.div>
      )}

      {type === 'software' && (
        <motion.div
          key="demo-software"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="my-5 rounded-xl bg-void border border-subtle overflow-hidden"
        >
          <div className="grid grid-cols-12 min-h-[210px]">
            {/* Sidebar */}
            <div className="col-span-3 border-r border-subtle p-3 space-y-2.5 bg-navy/40">
              <div className="w-full h-5 rounded bg-cyan/15 border border-cyan/30 flex items-center px-2 font-mono text-[9px] text-cyan">
                ADMIN
              </div>
              <div className="space-y-1.5 font-mono text-[9px] text-muted">
                <div className="px-2 py-1 rounded bg-surface text-ink">Overview</div>
                <div className="px-2 py-1">Dispatch</div>
                <div className="px-2 py-1">Invoices</div>
                <div className="px-2 py-1">Roles</div>
              </div>
            </div>

            {/* Data Table & Status */}
            <div className="col-span-9 p-4 space-y-3">
              <div className="flex items-center justify-between font-mono text-[10px]">
                <span className="text-ink font-semibold">Workflow Queue</span>
                <span className="text-success">● API CONNECTED</span>
              </div>
              <div className="space-y-2 font-mono text-[10px]">
                {[
                  { id: '#ORD-104', role: 'Dispatcher', state: 'Verified', color: 'text-success' },
                  { id: '#ORD-105', role: 'Field Tech', state: 'In Progress', color: 'text-cyan' },
                  { id: '#ORD-106', role: 'Customer', state: 'Signed', color: 'text-ink' },
                ].map((row) => (
                  <div
                    key={row.id}
                    className="flex items-center justify-between px-3 py-2 rounded-lg bg-navy/60 border border-subtle"
                  >
                    <span className="text-ink">{row.id}</span>
                    <span className="text-muted">{row.role}</span>
                    <span className={row.color}>{row.state}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {type === 'booking' && (
        <motion.div
          key="demo-booking"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="my-5 rounded-xl bg-void border border-subtle p-4 space-y-3"
        >
          <div className="flex items-center justify-between font-mono text-[10px]">
            <span className="text-ink font-semibold">SELECT CONSULTATION SLOT</span>
            <span className="text-cyan">SLOT LOCKING ACTIVE</span>
          </div>
          <div className="grid grid-cols-4 gap-2 font-mono text-[10px]">
            {['09:30 AM', '10:30 AM', '11:30 AM', '04:00 PM'].map((slot, i) => (
              <div
                key={slot}
                className={`py-2.5 px-2 rounded-lg text-center border ${
                  i === 1
                    ? 'bg-cyan text-void border-cyan font-bold'
                    : 'bg-navy/70 text-ink/80 border-subtle'
                }`}
              >
                {slot}
              </div>
            ))}
          </div>
          <div className="rounded-lg bg-navy/80 border border-success/30 px-3.5 py-2.5 flex items-center justify-between font-mono text-[10px]">
            <span className="text-ink/90">WhatsApp Confirmation → Auto-Dispatched</span>
            <span className="text-success">CONFIRMED</span>
          </div>
        </motion.div>
      )}

      {type === 'mvp' && (
        <motion.div
          key="demo-mvp"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="my-5 grid grid-cols-12 gap-3 items-stretch"
        >
          <div className="col-span-5 rounded-xl border border-dashed border-white/25 bg-void/70 p-3.5 flex flex-col justify-between">
            <span className="font-mono text-[9px] text-muted">01 // SCHEMA &amp; WIREFRAME</span>
            <div className="space-y-2 my-3">
              <div className="h-2.5 w-3/4 border border-white/25 rounded-sm" />
              <div className="h-14 w-full border border-white/15 rounded-sm" />
              <div className="h-2.5 w-1/2 border border-white/20 rounded-sm" />
            </div>
            <span className="font-mono text-[9px] text-muted">Auth + Multi-Tenant</span>
          </div>
          <div className="col-span-7 rounded-xl border border-cyan/40 bg-void p-3.5 flex flex-col justify-between">
            <div className="flex items-center justify-between font-mono text-[9px]">
              <span className="text-cyan">02 // PRODUCTION SAAS</span>
              <span className="text-success">CI/CD READY</span>
            </div>
            <div className="space-y-2 my-3">
              <div className="h-3 w-4/5 bg-ink/90 rounded-sm" />
              <div className="h-14 w-full bg-gradient-to-br from-electric/30 to-cyan/25 border border-cyan/35 rounded-sm p-2 flex items-end">
                <div className="w-full flex gap-1.5 items-end h-8">
                  <div className="flex-1 bg-cyan/50 h-4 rounded-t-sm" />
                  <div className="flex-1 bg-cyan/70 h-7 rounded-t-sm" />
                  <div className="flex-1 bg-cyan h-8 rounded-t-sm" />
                  <div className="flex-1 bg-electric/80 h-6 rounded-t-sm" />
                </div>
              </div>
            </div>
            <span className="font-mono text-[9px] text-ink/80">Full IP Handover</span>
          </div>
        </motion.div>
      )}

      <div className="flex items-center justify-between pt-3 border-t border-subtle font-mono text-[10px] text-muted">
        <span>SPARKNEXZ STUDIO ARCHITECTURE</span>
        <span>RESPONSIVE • ACCESSIBLE</span>
      </div>
    </div>
  );
}
