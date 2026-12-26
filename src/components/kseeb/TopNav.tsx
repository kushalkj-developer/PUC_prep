"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, X } from "lucide-react";
import { APP_NAME } from "./data";
import type { Route } from "./useHashRouter";

interface TopNavProps {
  route: Route;
  navigate: (route: Route) => void;
  onOpenPalette: () => void;
}

interface NavLinkItem {
  id: string;
  label: string;
  target: Route;
  isActive: (route: Route) => boolean;
}

const NAV_LINKS: NavLinkItem[] = [
  {
    id: "models",
    label: "Model QPs",
    target: { view: "branch", branch: "models" },
    isActive: (r) => (r.view === "branch" || r.view === "subject") && r.branch === "models",
  },
  {
    id: "pyqs",
    label: "PYQs",
    target: { view: "branch", branch: "pyqs" },
    isActive: (r) => (r.view === "branch" || r.view === "subject") && r.branch === "pyqs",
  },
  {
    id: "timer",
    label: "Focus Timer",
    target: { view: "timer" },
    isActive: (r) => r.view === "timer",
  },
  {
    id: "stats",
    label: "Study Stats",
    target: { view: "stats" },
    isActive: (r) => r.view === "stats",
  },
  {
    id: "about",
    label: "About",
    target: { view: "about" },
    isActive: (r) => r.view === "about",
  },
];

export function TopNav({ route, navigate, onOpenPalette }: TopNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [route]);

  const handleGo = (target: Route) => {
    setMobileOpen(false);
    navigate(target);
  };

  return (
    <header
      data-nova-header
      className="sticky top-0 z-40 border-b border-white/10 bg-[#070B14]/92 backdrop-blur-md print:hidden"
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Zone 1: Wordmark */}
        <button
          type="button"
          onClick={() => handleGo({ view: "home" })}
          className="font-display shrink-0 whitespace-nowrap text-lg font-extrabold tracking-tight text-white transition-opacity hover:opacity-85 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          aria-label={`${APP_NAME} home`}
        >
          {APP_NAME}
        </button>

        {/* Zone 2: Concise navigation links (desktop) */}
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => {
            const active = item.isActive(route);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleGo(item.target)}
                aria-current={active ? "page" : undefined}
                className={`relative whitespace-nowrap px-3.5 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                  active ? "text-white" : "text-slate-400 hover:text-slate-100"
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-line"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-sky-400"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action button + mobile toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            className="inline-flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-sky-400/35 bg-sky-400/12 px-3.5 text-sm font-semibold text-sky-200 transition-colors hover:border-sky-300/60 hover:bg-sky-400/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            aria-label="Open quick jump command palette"
          >
            <Search size={14} aria-hidden="true" />
            <span className="hidden sm:inline">Quick Jump</span>
            <span className="sm:hidden">Search</span>
            <kbd className="hidden rounded border border-sky-300/30 bg-sky-950/60 px-1.5 py-0.5 font-mono text-[10px] font-medium text-sky-200 lg:inline-block">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-200 transition-colors hover:border-white/25 hover:text-white md:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-t border-white/10 bg-[#0A1020] md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
              {NAV_LINKS.map((item) => {
                const active = item.isActive(route);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleGo(item.target)}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                      active
                        ? "bg-sky-400/15 text-sky-200"
                        : "text-slate-300 hover:bg-white/[0.05] hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />}
                  </button>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
