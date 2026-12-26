"use client";

/**
 * AppShell — the single-route orchestrator for NOVA·12.
 * Owns the hash router, stats session, sticky top navigation,
 * command palette, MotionConfig reduced-motion wrapper, view transitions and footer.
 */

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Background } from "./Background";
import { TopNav } from "./TopNav";
import { CommandPalette } from "./CommandPalette";
import { Footer } from "./Footer";
import { routeToHash, useHashRouter } from "./useHashRouter";
import { EMPTY_STATS, initSession, loadStats, trackSubjectVisit, type NovaStats } from "./stats";
import { viewVariants } from "./views/shared";
import { HomeView } from "./views/HomeView";
import { BranchView } from "./views/BranchView";
import { SubjectView } from "./views/SubjectView";
import { TimerView } from "./views/TimerView";
import { StatsView } from "./views/StatsView";
import { AboutView } from "./views/AboutView";

export function AppShell() {
  const { route, navigate, back } = useHashRouter();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [stats, setStats] = useState<NovaStats>(EMPTY_STATS);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading localStorage post-hydration avoids server/client mismatch
    setStats(initSession());
  }, []);

  useEffect(() => {
    if (route.view === "subject") {
      trackSubjectVisit(route.subject);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- re-sync stats from localStorage after the visit is recorded
      setStats(loadStats());
    }
  }, [route]);

  const handleStatsChange = useCallback((next: NovaStats) => {
    setStats(next);
  }, []);

  const isHome = route.view === "home";

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col text-slate-200">
        <Background />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-sky-400 focus:px-3 focus:py-2 focus:text-sm focus:font-bold focus:text-[#070B14]"
        >
          Skip to content
        </a>

        <TopNav
          route={route}
          navigate={navigate}
          onOpenPalette={() => setPaletteOpen(true)}
        />

        <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} navigate={navigate} />

        <div className="flex-1">
          <main
            id="main-content"
            className="mx-auto w-full max-w-7xl px-4 pb-20 pt-8 sm:px-6 sm:pt-12"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={routeToHash(route)}
                variants={viewVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                {route.view === "home" && <HomeView stats={stats} navigate={navigate} />}

                {route.view === "branch" && (
                  <BranchView
                    branch={route.branch}
                    onBack={back}
                    navigateSubject={(subjectId) =>
                      navigate({ view: "subject", branch: route.branch, subject: subjectId })
                    }
                  />
                )}

                {route.view === "subject" && (
                  <SubjectView
                    branch={route.branch}
                    subjectId={route.subject}
                    onBack={back}
                  />
                )}

                {route.view === "timer" && (
                  <TimerView stats={stats} onStatsChange={handleStatsChange} />
                )}

                {route.view === "stats" && (
                  <StatsView stats={stats} onStatsChange={handleStatsChange} />
                )}

                {route.view === "about" && <AboutView />}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>

        <Footer variant={isHome ? "full" : "compact"} />
      </div>
    </MotionConfig>
  );
}
