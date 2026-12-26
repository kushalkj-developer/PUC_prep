"use client";

import { FOOTER_TEXT, APP_NAME } from "./data";

interface FooterProps {
  variant?: "full" | "compact";
}

export function Footer({ variant = "compact" }: FooterProps) {
  if (variant === "compact") {
    return (
      <footer className="mt-auto border-t border-white/8 py-5 print:hidden">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-2 px-4 text-xs text-slate-500 sm:flex-row sm:px-6">
          <span>{FOOTER_TEXT}</span>
          <span>Karnataka State Board · PUC II Year Practice Hub</span>
        </div>
      </footer>
    );
  }

  return (
    <footer className="mt-auto border-t border-white/8 bg-[#070B14]/80 py-8 print:hidden">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
        <div>
          <p className="font-display text-base font-bold tracking-tight text-white">{APP_NAME}</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-400">
            Built for Karnataka State Board (KSEEB) Class 12 students. Papers are indicative
            practice material aligned to the board pattern.
          </p>
        </div>
        <p className="shrink-0 font-mono text-xs text-slate-500">{FOOTER_TEXT}</p>
      </div>
    </footer>
  );
}
