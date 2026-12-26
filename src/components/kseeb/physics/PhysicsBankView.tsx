import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  FileCheck2,
  Printer,
  Repeat2,
  Search,
  ZoomIn,
  ZoomOut,
  X,
} from "lucide-react";
import {
  ANSWER_SOURCE_LABELS,
  CHAPTER_META,
  MARK_CATEGORIES,
  PAPER_INVENTORY,
  PYQ_PAPER_INVENTORY,
  type MarkCategory,
  type PhysicsAnswer,
  type PhysicsQuestion,
} from "../../../data/physics/types";
import { PHYSICS_ANSWERS, PHYSICS_QUESTIONS } from "../../../data/physics/answers";
import { PYQ_ANSWERS, PYQ_QUESTIONS } from "../../../data/physics/pyq-answers";
import { PhysicsDiagram } from "./PhysicsDiagrams";
import { ConservationAuditView } from "./ConservationAuditView";

type WorkspaceTab = "chapters" | "audit";

export function PhysicsBankView({ mode = "models" }: { mode?: "models" | "pyqs" }) {
  const activeQuestions = mode === "pyqs" ? PYQ_QUESTIONS : PHYSICS_QUESTIONS;
  const activeAnswers = mode === "pyqs" ? PYQ_ANSWERS : PHYSICS_ANSWERS;
  const activeInventory = mode === "pyqs" ? PYQ_PAPER_INVENTORY : PAPER_INVENTORY;

  const [tab, setTab] = useState<WorkspaceTab>("chapters");
  const [selectedChapter, setSelectedChapter] = useState<number | null>(null);
  const [markFilter, setMarkFilter] = useState<MarkCategory | "all">("all");
  const [paperFilter, setPaperFilter] = useState<string>("all");
  const [repeatsOnly, setRepeatsOnly] = useState(false);
  const [query, setQuery] = useState("");
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set());
  const [highlightedGroup, setHighlightedGroup] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<{ src: string; caption: string } | null>(null);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    setTab("chapters");
    setSelectedChapter(null);
    setMarkFilter("all");
    setPaperFilter("all");
    setRepeatsOnly(false);
    setHighlightedGroup(null);
    setQuery("");
    setExpandedIds(new Set());
    setLightbox(null);
  }, [mode]);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const chapterSummaries = useMemo(() => {
    return CHAPTER_META.map((ch) => {
      const qs = activeQuestions.filter((q) => q.chapter === ch.number);
      const breakdown = MARK_CATEGORIES.map((c) => ({
        short: c.shortLabel,
        count: qs.filter((q) => q.category === c.id).length,
      })).filter((b) => b.count > 0);
      const topperCount = qs.filter((q) => {
        const t = activeAnswers[q.id]?.sourceType;
        return t === "topper" || t === "topper-plus-kseeb";
      }).length;
      const repeatCount = qs.filter((q) => q.repeatGroupId).length;
      return { ...ch, total: qs.length, breakdown, topperCount, repeatCount };
    });
  }, [activeQuestions, activeAnswers]);

  const currentChapterMeta = useMemo(
    () => CHAPTER_META.find((c) => c.number === selectedChapter) ?? null,
    [selectedChapter]
  );

  const chapterQuestions = useMemo(() => {
    if (selectedChapter === null) return [];
    return activeQuestions.filter((q) => q.chapter === selectedChapter);
  }, [activeQuestions, selectedChapter]);

  const markCounts = useMemo(() => {
    const counts: Record<string, number> = { all: chapterQuestions.length };
    for (const c of MARK_CATEGORIES) {
      counts[c.id] = chapterQuestions.filter((q) => q.category === c.id).length;
    }
    return counts;
  }, [chapterQuestions]);

  const visibleQuestions = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return chapterQuestions.filter((q) => {
      if (markFilter !== "all" && q.category !== markFilter) return false;
      if (paperFilter !== "all" && q.paperCode !== paperFilter) return false;
      if (repeatsOnly && !q.repeatGroupId) return false;
      if (highlightedGroup && q.repeatGroupId !== highlightedGroup) return false;
      if (needle) {
        const ans = activeAnswers[q.id];
        const hay = [
          q.stem,
          q.sourceTag,
          ...(q.options ?? []),
          ans?.finalAnswer ?? "",
          ...(ans?.steps ?? []),
          ans?.secondary?.finalAnswer ?? "",
          ...(ans?.secondary?.steps ?? []),
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });
  }, [chapterQuestions, activeAnswers, markFilter, paperFilter, repeatsOnly, highlightedGroup, query]);

  const allVisibleExpanded =
    visibleQuestions.length > 0 && visibleQuestions.every((q) => expandedIds.has(q.id));

  const toggleAnswer = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAllVisible = () => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (allVisibleExpanded) {
        for (const q of visibleQuestions) next.delete(q.id);
      } else {
        for (const q of visibleQuestions) next.add(q.id);
      }
      return next;
    });
  };

  const openChapter = (num: number) => {
    setSelectedChapter(num);
    setMarkFilter("all");
    setPaperFilter("all");
    setRepeatsOnly(false);
    setHighlightedGroup(null);
    setQuery("");
    setExpandedIds(new Set());
  };

  const handlePrintChapter = () => {
    setExpandedIds(new Set(visibleQuestions.map((q) => q.id)));
    setTimeout(() => window.print(), 120);
  };

  return (
    <div className="space-y-6">
      {/* Compact Unboxed Metadata & Mode Switch */}
      <div className="print-hide flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <p className="text-xs text-slate-400 tabular-nums">
          {mode === "pyqs" ? (
            <>
              14 chapters <span aria-hidden="true">·</span> {activeQuestions.length} verbatim questions{" "}
              <span aria-hidden="true">·</span> {activeInventory.length} PYQ papers (2024–2026){" "}
              <span aria-hidden="true">·</span> Priority: Topper → Jeevith → KSEEB Scheme{" "}
              <span aria-hidden="true">·</span> Dual solutions for all &gt;2M
            </>
          ) : (
            <>
              14 chapters <span aria-hidden="true">·</span> 585 verbatim questions{" "}
              <span aria-hidden="true">·</span> 13 papers (11 MQPs + 2 PYQs){" "}
              <span aria-hidden="true">·</span> Priority: Topper 70/70 → Jeevith → KSEEB Scheme
            </>
          )}
        </p>

        <div
          role="tablist"
          aria-label="Physics question bank view"
          className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#0D1424]/80 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === "chapters"}
            onClick={() => setTab("chapters")}
            className={`relative whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
              tab === "chapters"
                ? "text-sky-100"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {tab === "chapters" && (
              <motion.span
                layoutId="physics-tab-pill"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-md bg-sky-400/20 border border-sky-400/35"
              />
            )}
            <span className="relative z-10">Chapter Bank</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "audit"}
            onClick={() => setTab("audit")}
            className={`relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
              tab === "audit"
                ? "text-sky-100"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {tab === "audit" && (
              <motion.span
                layoutId="physics-tab-pill"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-md bg-sky-400/20 border border-sky-400/35"
              />
            )}
            <FileCheck2 size={13} className="relative z-10" aria-hidden="true" />
            <span className="relative z-10">Conservation Audit</span>
          </button>
        </div>
      </div>

      {tab === "audit" ? (
        <ConservationAuditView mode={mode} />
      ) : selectedChapter === null ? (
        /* Chapter Picker Grid (Chapters 1–14) */
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {chapterSummaries.map((ch) => (
            <button
              key={ch.number}
              type="button"
              onClick={() => openChapter(ch.number)}
              className="nova-surface-interactive group flex flex-col justify-between rounded-2xl p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-slate-400 tabular-nums">
                  <span>
                    Chapter {String(ch.number).padStart(2, "0")} · {ch.part}
                  </span>
                  <span className="font-semibold text-sky-300">{ch.total} Qs</span>
                </div>
                <h3 className="font-display mt-2 text-base font-bold text-white group-hover:text-sky-100">
                  {ch.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400 tabular-nums">
                  {ch.breakdown.map((b) => `${b.count} ${b.short}`).join(" · ")}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-3 text-[11px] text-slate-400 tabular-nums">
                <span>
                  {ch.topperCount > 0
                    ? `${ch.topperCount} Topper-linked`
                    : "Jeevith & KSEEB Scheme"}
                  {" · "}
                  {ch.repeatCount} repeat-linked
                </span>
                <span className="font-semibold text-sky-300 transition-transform duration-150 group-hover:translate-x-0.5">
                  Open chapter →
                </span>
              </div>
            </button>
          ))}
        </div>
      ) : (
        /* Chapter Study Workspace (Chapter → Marks-Wise) */
        <div className="space-y-5">
          {/* Chapter header bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSelectedChapter(null)}
                className="print-hide inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/[0.09]"
              >
                <ArrowLeft size={14} aria-hidden="true" />
                All Chapters
              </button>
              <div>
                <h2 className="text-lg font-semibold text-white">
                  Chapter {currentChapterMeta?.number}: {currentChapterMeta?.title}
                </h2>
                <p className="text-xs text-slate-400 tabular-nums">
                  Showing {visibleQuestions.length} of {chapterQuestions.length} verbatim questions
                </p>
              </div>
            </div>

            <div className="print-hide flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={toggleAllVisible}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/[0.09]"
              >
                {allVisibleExpanded ? (
                  <>
                    <EyeOff size={13} aria-hidden="true" />
                    Hide Answers
                  </>
                ) : (
                  <>
                    <Eye size={13} aria-hidden="true" />
                    Show Answers
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handlePrintChapter}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/[0.09]"
              >
                <Printer size={13} aria-hidden="true" />
                Print Chapter
              </button>
            </div>
          </div>

          {/* Marks-Wise Segmented Filter Bar */}
          <div className="print-hide flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.025] p-1.5">
            <button
              type="button"
              onClick={() => {
                setMarkFilter("all");
                setHighlightedGroup(null);
              }}
              className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium tabular-nums transition-colors ${
                markFilter === "all"
                  ? "bg-cyan-400/20 text-cyan-200"
                  : "text-slate-400 hover:bg-white/[0.05] hover:text-slate-200"
              }`}
            >
              All ({markCounts.all})
            </button>
            {MARK_CATEGORIES.map((cat) => {
              const count = markCounts[cat.id] ?? 0;
              if (count === 0) return null;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setMarkFilter(cat.id);
                    setHighlightedGroup(null);
                  }}
                  className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium tabular-nums transition-colors ${
                    markFilter === cat.id
                      ? "bg-cyan-400/20 text-cyan-200"
                      : "text-slate-400 hover:bg-white/[0.05] hover:text-slate-200"
                  }`}
                >
                  {cat.shortLabel} ({count})
                </button>
              );
            })}
          </div>

          {/* Search + Paper filter + Repeats toggle */}
          <div className="print-hide flex flex-wrap items-center gap-2.5">
            <div className="relative min-w-[220px] flex-1">
              <Search
                size={14}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search verbatim text, formula, or paper code (e.g. M1-25)…"
                aria-label="Search chapter questions"
                className="w-full rounded-lg border border-white/10 bg-white/[0.03] py-2 pl-9 pr-3 text-xs text-slate-100 placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
              />
            </div>

            <select
              value={paperFilter}
              onChange={(e) => setPaperFilter(e.target.value)}
              aria-label="Filter by paper code"
              className="rounded-lg border border-white/10 bg-[#0b1120] px-3 py-2 text-xs text-slate-200 focus:border-cyan-400/60 focus:outline-none"
            >
              <option value="all">
                All {activeInventory.length} {mode === "pyqs" ? "PYQ papers" : "papers"}
              </option>
              {activeInventory.map((p) => (
                <option key={p.code} value={p.code}>
                  {p.code} ({p.kind})
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setRepeatsOnly((v) => !v)}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                repeatsOnly
                  ? "border-amber-400/40 bg-amber-400/15 text-amber-200"
                  : "border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.06]"
              }`}
            >
              <Repeat2 size={13} aria-hidden="true" />
              Repeats Only
            </button>

            {highlightedGroup && (
              <button
                type="button"
                onClick={() => setHighlightedGroup(null)}
                className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg border border-cyan-400/35 bg-cyan-400/10 px-3 py-2 text-xs font-medium text-cyan-200"
              >
                Clear Repeat Filter
                <X size={12} aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Verbatim Question Cards */}
          {visibleQuestions.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-10 text-center text-sm text-slate-400">
              No questions match your current filter. Try clearing the search or paper filter.
            </div>
          ) : (
            <div className="space-y-4">
              {visibleQuestions.map((q, idx) => (
                <QuestionCard
                  key={q.id}
                  question={q}
                  index={idx + 1}
                  answer={activeAnswers[q.id]}
                  expanded={expandedIds.has(q.id)}
                  onToggle={() => toggleAnswer(q.id)}
                  onCompareRepeat={(gid) =>
                    setHighlightedGroup((prev) => (prev === gid ? null : gid))
                  }
                  onZoomImage={(src, caption) => {
                    setZoom(1);
                    setLightbox({ src, caption });
                  }}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Zoomable Image Lightbox Modal */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Answer scan viewer"
          className="fixed inset-0 z-50 flex flex-col bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setLightbox(null)}
        >
          <div
            className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 pb-3 text-xs text-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="truncate font-medium">{lightbox.caption}</p>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.25).toFixed(2)))}
                aria-label="Zoom out"
                className="rounded-lg border border-white/15 bg-white/10 p-1.5 hover:bg-white/20"
              >
                <ZoomOut size={15} />
              </button>
              <span className="min-w-[44px] text-center tabular-nums">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(2.5, +(z + 0.25).toFixed(2)))}
                aria-label="Zoom in"
                className="rounded-lg border border-white/15 bg-white/10 p-1.5 hover:bg-white/20"
              >
                <ZoomIn size={15} />
              </button>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close viewer"
                className="rounded-lg border border-white/15 bg-white/10 p-1.5 hover:bg-white/20"
              >
                <X size={15} />
              </button>
            </div>
          </div>

          <div
            className="nova-scroll mx-auto flex w-full max-w-5xl flex-1 items-start justify-center overflow-auto rounded-xl border border-white/10 bg-[#0b1120] p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightbox.src}
              alt={lightbox.caption}
              referrerPolicy="no-referrer"
              style={{ transform: `scale(${zoom})`, transformOrigin: "top center" }}
              className="max-w-full rounded transition-transform duration-150"
            />
          </div>
        </div>
      )}
    </div>
  );
}

interface QuestionCardProps {
  question: PhysicsQuestion;
  index: number;
  answer?: PhysicsAnswer;
  expanded: boolean;
  onToggle: () => void;
  onCompareRepeat: (groupId: string) => void;
  onZoomImage: (src: string, caption: string) => void;
}

function QuestionCard({
  question: q,
  index,
  answer,
  expanded,
  onToggle,
  onCompareRepeat,
  onZoomImage,
}: QuestionCardProps) {
  const catMeta = MARK_CATEGORIES.find((c) => c.id === q.category);
  const srcMeta = answer ? ANSWER_SOURCE_LABELS[answer.sourceType] : null;

  return (
    <article className="print-avoid-break rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition-colors hover:border-white/20">
      {/* Unboxed Quiet Metadata Line */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 tabular-nums">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-mono font-semibold text-white">Q{index}</span>
          <span aria-hidden="true">·</span>
          <span>
            {catMeta?.shortLabel ?? `${q.marks}M`}
            {q.markSplit ? ` (${q.markSplit})` : ""}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-mono text-cyan-300">{q.sourceTag}</span>
          {q.repeatGroupId && q.repeatIndex && q.repeatTotal && (
            <>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onCompareRepeat(q.repeatGroupId!)}
                className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 hover:underline"
                title="Compare all occurrences of this repeated question"
              >
                <Repeat2 size={12} aria-hidden="true" />
                Repeat #{q.repeatIndex} of {q.repeatTotal}
                {q.twistNote ? ` (${q.twistNote})` : ""}
              </button>
            </>
          )}
        </div>

        {srcMeta && (
          <span className="text-[11px] font-medium text-slate-300">
            Source: {srcMeta.label}
            {answer?.secondary ? " · 2 solutions" : ""}
          </span>
        )}
      </div>

      {/* Exact Verbatim Question Stem */}
      <p className="mt-3 text-[15px] leading-relaxed text-slate-100">{q.stem}</p>

      {/* Case D: Structured Match-the-Following Table */}
      {q.matchTable && (
        <div className="mt-3 overflow-x-auto rounded-xl border border-white/10 bg-white/[0.02]">
          <table className="w-full min-w-[420px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-slate-400">
                <th className="px-3 py-2 font-medium" colSpan={2}>
                  {q.matchTable.col1Title}
                </th>
                <th className="border-l border-white/10 px-3 py-2 font-medium" colSpan={2}>
                  {q.matchTable.col2Title}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-slate-200">
              {q.matchTable.rows.map((r) => (
                <tr key={r[0]}>
                  <td className="w-10 px-3 py-2 font-mono text-cyan-300">{r[0]}</td>
                  <td className="px-3 py-2">{r[1]}</td>
                  <td className="w-10 border-l border-white/10 px-3 py-2 font-mono text-amber-300">
                    {r[2]}
                  </td>
                  <td className="px-3 py-2">{r[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* MCQ Options */}
      {q.options && (
        <ul className="mt-3 grid grid-cols-1 gap-1.5 text-sm text-slate-300 sm:grid-cols-2">
          {q.options.map((opt) => (
            <li key={opt} className="rounded-lg bg-white/[0.025] px-3 py-1.5">
              {opt}
            </li>
          ))}
        </ul>
      )}

      {/* Question-Side Embedded Figure (SVG Schematic) */}
      {q.questionDiagramKey && <PhysicsDiagram diagramKey={q.questionDiagramKey} />}

      {/* Answer Accordion Trigger */}
      {answer && (
        <div className="mt-4 border-t border-white/[0.08] pt-3">
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={expanded}
            className="print-hide flex w-full items-center justify-between gap-2 text-left text-xs font-medium text-cyan-300 transition-colors hover:text-cyan-200"
          >
            <span>
              {expanded ? "Hide Answer" : "View Answer"}
              <span className="ml-2 font-normal text-slate-500">· {answer.sourceRef}</span>
            </span>
            {expanded ? (
              <ChevronUp size={15} aria-hidden="true" />
            ) : (
              <ChevronDown size={15} aria-hidden="true" />
            )}
          </button>

          {expanded && (
            <div className="mt-3 space-y-3 rounded-xl border border-white/[0.08] bg-[#070b14]/80 p-4 text-sm">
              {/* Source priority header */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-white">
                  {srcMeta?.label}
                </span>
                <span className="text-slate-400">{answer.sourceRef}</span>
              </div>

              {answer.finalAnswer && (
                <p className="font-mono text-sm font-semibold text-emerald-300">
                  Ans: {answer.finalAnswer}
                </p>
              )}

              {/* Real Cropped Topper / Jeevith Answer Images */}
              {answer.croppedImages && answer.croppedImages.length > 0 && (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {answer.croppedImages.map((img) => (
                    <figure
                      key={img.src}
                      className="overflow-hidden rounded-xl border border-white/10 bg-[#0b1120]"
                    >
                      <button
                        type="button"
                        onClick={() => onZoomImage(img.src, `${q.sourceTag} — ${img.caption}`)}
                        className="group relative block w-full overflow-hidden text-left"
                      >
                        <img
                          src={img.src}
                          alt={img.caption}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="h-auto max-h-[380px] w-full object-contain bg-white transition-transform duration-150 group-hover:scale-[1.01]"
                        />
                        <span className="print-hide absolute bottom-2 right-2 inline-flex items-center gap-1 rounded bg-black/75 px-2 py-1 text-[10px] font-medium text-white">
                          <ZoomIn size={11} aria-hidden="true" />
                          Zoom
                        </span>
                      </button>
                      <figcaption className="px-3 py-2 text-[11px] text-slate-400">
                        {img.caption} · <span className="text-emerald-300">{img.marksCovered}</span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}

              {/* Structured Step-by-Step Points / Equations */}
              {answer.steps.length > 0 && (
                <ol className="list-decimal space-y-1.5 pl-5 text-xs leading-relaxed text-slate-200">
                  {answer.steps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              )}

              {/* Case 1 Partial Match: Additional KSEEB Points */}
              {answer.additionalPoints && answer.additionalPoints.length > 0 && (
                <div className="rounded-lg border border-amber-400/25 bg-amber-400/[0.06] p-3">
                  <p className="text-xs font-semibold text-amber-200">
                    {answer.additionalLabel ?? "Additional Points (KSEEB Scheme)"}
                  </p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-200">
                    {answer.additionalPoints.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Inline SVG Answer Diagram / Graph / Waveform / Energy Band */}
              {answer.answerDiagramKey && (
                <PhysicsDiagram diagramKey={answer.answerDiagramKey} />
              )}

              {/* Secondary / Alternate Solution (Approach 2 for >2M PYQs) */}
              {answer.secondary && (
                <div className="mt-4 space-y-3 rounded-xl border border-cyan-400/20 bg-cyan-400/[0.03] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-cyan-200">
                      Alternate Solution (Approach 2) ·{" "}
                      {ANSWER_SOURCE_LABELS[answer.secondary.sourceType].label}
                    </span>
                    <span className="text-slate-400">{answer.secondary.sourceRef}</span>
                  </div>

                  {answer.secondary.finalAnswer && (
                    <p className="font-mono text-xs font-semibold text-emerald-300">
                      Ans: {answer.secondary.finalAnswer}
                    </p>
                  )}

                  {answer.secondary.croppedImages && answer.secondary.croppedImages.length > 0 && (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {answer.secondary.croppedImages.map((img) => (
                        <figure
                          key={`sec-${img.src}`}
                          className="overflow-hidden rounded-xl border border-white/10 bg-[#0b1120]"
                        >
                          <button
                            type="button"
                            onClick={() => onZoomImage(img.src, `${q.sourceTag} (Approach 2) — ${img.caption}`)}
                            className="group relative block w-full overflow-hidden text-left"
                          >
                            <img
                              src={img.src}
                              alt={img.caption}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              className="h-auto max-h-[380px] w-full bg-white object-contain transition-transform duration-150 group-hover:scale-[1.01]"
                            />
                            <span className="print-hide absolute bottom-2 right-2 inline-flex items-center gap-1 rounded bg-black/75 px-2 py-1 text-[10px] font-medium text-white">
                              <ZoomIn size={11} aria-hidden="true" />
                              Zoom
                            </span>
                          </button>
                          <figcaption className="px-3 py-2 text-[11px] text-slate-400">
                            {img.caption} · <span className="text-emerald-300">{img.marksCovered}</span>
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  )}

                  {answer.secondary.steps.length > 0 && (
                    <ol className="list-decimal space-y-1.5 pl-5 text-xs leading-relaxed text-slate-200">
                      {answer.secondary.steps.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                  )}

                  {answer.secondary.additionalPoints && answer.secondary.additionalPoints.length > 0 && (
                    <div className="rounded-lg border border-amber-400/25 bg-amber-400/[0.06] p-3">
                      <p className="text-xs font-semibold text-amber-200">
                        {answer.secondary.additionalLabel ?? "Additional Points (KSEEB Scheme)"}
                      </p>
                      <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-200">
                        {answer.secondary.additionalPoints.map((pt, i) => (
                          <li key={i}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {answer.secondary.answerDiagramKey &&
                    answer.secondary.answerDiagramKey !== answer.answerDiagramKey && (
                      <PhysicsDiagram diagramKey={answer.secondary.answerDiagramKey} />
                    )}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </article>
  );
}
