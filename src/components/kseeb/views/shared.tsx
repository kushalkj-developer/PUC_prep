"use client";

/**
 * Shared UI UX Pro Max building blocks for NOVA·12 views.
 */

import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

export const viewVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.34, ease: [0.16, 1, 0.3, 1] as const },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.2, ease: [0.4, 0, 1, 1] as const },
  },
};

export const staggerItem = {
  hidden: { opacity: 0, y: 14 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.05 * i, duration: 0.32, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export function StaggerItem({
  index,
  className,
  children,
}: {
  index: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <motion.div
      custom={index}
      variants={staggerItem}
      initial="hidden"
      animate="visible"
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SurfaceCard({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`nova-surface rounded-2xl ${className ?? ""}`}
    >
      {children}
    </div>
  );
}

// Keep GlassCard export alias for backwards compatibility across inner views
export const GlassCard = SurfaceCard;

interface ViewHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  accent?: string;
  onBack?: () => void;
  backLabel?: string;
  right?: ReactNode;
}

export function ViewHeader({
  eyebrow,
  title,
  subtitle,
  accent = "#38BDF8",
  onBack,
  backLabel = "Back",
  right,
}: ViewHeaderProps) {
  return (
    <header className="mb-8 border-b border-white/8 pb-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="mb-4 inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
            >
              <ArrowLeft size={13} aria-hidden="true" />
              {backLabel}
            </button>
          )}
          <p
            className="mb-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.22em]"
            style={{ color: accent }}
          >
            {eyebrow}
          </p>
          <h1 className="font-display text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
              {subtitle}
            </p>
          )}
        </div>
        {right && <div className="shrink-0">{right}</div>}
      </div>
    </header>
  );
}

/**
 * Unboxed inline metadata row separated by hairline middots (zero pill spam).
 */
export function MetaRow({
  items,
  className,
}: {
  items: ReactNode[];
  className?: string;
}) {
  return (
    <div
      className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-400 ${className ?? ""}`}
    >
      {items.map((item, idx) => (
        <span key={idx} className="inline-flex items-center gap-2.5">
          {idx > 0 && (
            <span className="text-slate-600" aria-hidden="true">
              ·
            </span>
          )}
          <span className="inline-flex items-center gap-1.5">{item}</span>
        </span>
      ))}
    </div>
  );
}

/**
 * Minimal unboxed tag/accent helper kept only for backwards compatibility.
 */
export function Chip({
  children,
  color,
  className,
}: {
  children: ReactNode;
  color?: string;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-medium ${className ?? ""}`}
      style={color ? { color } : undefined}
    >
      {children}
    </span>
  );
}
