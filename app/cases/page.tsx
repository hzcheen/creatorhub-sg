"use client";

import { useState, useMemo } from "react";
import { caseStudies } from "@/data/cases";
import type { CaseStudy, CreatorNiche } from "@/types";
import Badge from "@/components/ui/Badge";
import SearchInput from "@/components/ui/SearchInput";
import {
  Search,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  Film,
  ListOrdered,
  Users,
  Zap,
  CheckCircle2,
  XCircle,
  MapPin,
  BookOpen,
  SlidersHorizontal,
  ArrowUpRight,
} from "lucide-react";

// ─── Constants ───

const ALL_NICHES: CreatorNiche[] = [
  "beauty",
  "skincare",
  "haircare",
  "fashion",
  "food",
  "home",
  "wellness",
  "gadgets",
  "baby-family",
  "travel",
  "lifestyle",
  "general",
];

const ALL_GOALS = ["growth", "conversion", "brand-collab", "ugc"];

const NICHE_LABELS: Record<string, string> = {
  beauty: "Beauty",
  skincare: "Skincare",
  haircare: "Haircare",
  fashion: "Fashion",
  food: "Food",
  home: "Home",
  wellness: "Wellness",
  gadgets: "Gadgets",
  "baby-family": "Baby & Family",
  travel: "Travel",
  lifestyle: "Lifestyle",
  general: "General",
};

const GOAL_LABELS: Record<string, string> = {
  growth: "Growth",
  conversion: "Conversion",
  "brand-collab": "Brand Collab",
  ugc: "UGC",
};

const GOAL_VARIANTS: Record<string, "success" | "warning" | "info" | "accent"> = {
  growth: "accent",
  conversion: "success",
  "brand-collab": "warning",
  ugc: "info",
};

// ─── Case Study Card ───

function CaseStudyCard({ caseStudy }: { caseStudy: CaseStudy }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="card overflow-hidden border-l-4 border-l-brand-500 hover:border-l-brand-600 transition-colors">
      <div className="p-6 md:p-8">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <h2 className="heading-3 flex-1 min-w-0">{caseStudy.title}</h2>
          <button
            onClick={() => setExpanded(!expanded)}
            className="btn-ghost px-3 py-1.5 text-sm gap-1.5 shrink-0"
            aria-expanded={expanded}
            aria-label={expanded ? "Collapse details" : "Expand details"}
          >
            {expanded ? (
              <>
                <ChevronUp className="w-4 h-4" />
                <span className="hidden sm:inline">Collapse</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4" />
                <span className="hidden sm:inline">Details</span>
              </>
            )}
          </button>
        </div>

        {/* Meta badges */}
        <div className="flex flex-wrap items-center gap-2 mb-5">
          <Badge variant="info">{NICHE_LABELS[caseStudy.niche] || caseStudy.niche}</Badge>
          <Badge variant="outline">{caseStudy.creatorType}</Badge>
          <Badge variant={GOAL_VARIANTS[caseStudy.goal] || "default"}>
            {GOAL_LABELS[caseStudy.goal] || caseStudy.goal}
          </Badge>
        </div>

        {/* Why It Worked — the key insight, prominent */}
        <div className="bg-brand-50/60 rounded-xl p-4 md:p-5 mb-5 border border-brand-100">
          <div className="flex items-start gap-3">
            <Lightbulb className="w-5 h-5 text-brand-500 mt-0.5 shrink-0" />
            <div>
              <h4 className="heading-4 mb-1.5 text-brand-800">Why It Worked</h4>
              <p className="body text-surface-700">{caseStudy.whyItWorked}</p>
            </div>
          </div>
        </div>

        {/* Expandable detailed sections */}
        {expanded && (
          <div className="space-y-4 mb-5 animate-fade-in">
            {/* Hook Breakdown */}
            <div className="bg-surface-50 rounded-xl p-4 md:p-5 border border-surface-200">
              <div className="flex items-start gap-3">
                <Film className="w-5 h-5 text-accent-rose mt-0.5 shrink-0" />
                <div>
                  <h4 className="heading-4 mb-1.5">Hook Breakdown</h4>
                  <p className="body-sm whitespace-pre-line">{caseStudy.hookBreakdown}</p>
                </div>
              </div>
            </div>

            {/* Script Structure */}
            <div className="bg-surface-50 rounded-xl p-4 md:p-5 border border-surface-200">
              <div className="flex items-start gap-3">
                <ListOrdered className="w-5 h-5 text-accent-violet mt-0.5 shrink-0" />
                <div>
                  <h4 className="heading-4 mb-1.5">Script Structure</h4>
                  <p className="body-sm whitespace-pre-line">{caseStudy.scriptStructure}</p>
                </div>
              </div>
            </div>

            {/* Audience Trigger */}
            <div className="bg-surface-50 rounded-xl p-4 md:p-5 border border-surface-200">
              <div className="flex items-start gap-3">
                <Users className="w-5 h-5 text-accent-sky mt-0.5 shrink-0" />
                <div>
                  <h4 className="heading-4 mb-1.5">Audience Trigger</h4>
                  <p className="body-sm">{caseStudy.audienceTrigger}</p>
                </div>
              </div>
            </div>

            {/* Conversion Trigger */}
            <div className="bg-surface-50 rounded-xl p-4 md:p-5 border border-surface-200">
              <div className="flex items-start gap-3">
                <Zap className="w-5 h-5 text-accent-amber mt-0.5 shrink-0" />
                <div>
                  <h4 className="heading-4 mb-1.5">Conversion Trigger</h4>
                  <p className="body-sm">{caseStudy.conversionTrigger}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* What to Replicate */}
        <div className="mb-4">
          <h4 className="heading-4 mb-2 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            What to Replicate
          </h4>
          <ul className="space-y-1.5">
            {caseStudy.whatCanReplicate.map((item, i) => (
              <li key={i} className="body-sm flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* What NOT to Copy */}
        <div className="mb-4">
          <h4 className="heading-4 mb-2 flex items-center gap-2">
            <XCircle className="w-4 h-4 text-rose-500" />
            What NOT to Copy
          </h4>
          <ul className="space-y-1.5">
            {caseStudy.whatNotToCopy.map((item, i) => (
              <li key={i} className="body-sm flex items-start gap-2">
                <XCircle className="w-3.5 h-3.5 text-rose-400 mt-0.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* SG Relevance Note — quote-style highlight */}
        <div className="relative bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-4 md:p-5 border border-amber-200">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
            <div>
              <h4 className="heading-4 mb-1.5 text-amber-800">SG Relevance Note</h4>
              <p className="body-sm text-surface-700">{caseStudy.sgRelevanceNote}</p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

// ─── Empty State ───

function EmptyState({
  hasActiveFilters,
  onClear,
}: {
  hasActiveFilters: boolean;
  onClear: () => void;
}) {
  return (
    <div className="card p-12 md:p-16 text-center">
      <div className="max-w-md mx-auto">
        <div className="w-16 h-16 rounded-2xl bg-surface-100 flex items-center justify-center mx-auto mb-5">
          <BookOpen className="w-8 h-8 text-surface-400" />
        </div>
        {hasActiveFilters ? (
          <>
            <h3 className="heading-3 mb-2">No matching case studies</h3>
            <p className="body text-surface-500 mb-6">
              No case studies match your current filters. Try adjusting your niche, goal, or
              search term to find more content analyses.
            </p>
            <button onClick={onClear} className="btn-secondary">
              Clear all filters
            </button>
          </>
        ) : (
          <>
            <h3 className="heading-3 mb-2">No case studies yet</h3>
            <p className="body text-surface-500">
              Our case study library is being built. Check back soon for detailed
              breakdowns of winning TikTok content patterns from Singapore creators.
            </p>
          </>
        )}
      </div>
    </div>
  );
}

// ─── Page ───

export default function CasesPage() {
  const [search, setSearch] = useState("");
  const [selectedNiche, setSelectedNiche] = useState<string>("");
  const [selectedGoal, setSelectedGoal] = useState<string>("");

  const filtered = useMemo(() => {
    let results = caseStudies;

    if (selectedNiche) {
      results = results.filter((c) => c.niche === selectedNiche);
    }
    if (selectedGoal) {
      results = results.filter((c) => c.goal === selectedGoal);
    }
    if (search.trim()) {
      const term = search.toLowerCase();
      results = results.filter(
        (c) =>
          c.title.toLowerCase().includes(term) ||
          c.niche.toLowerCase().includes(term) ||
          c.creatorType.toLowerCase().includes(term) ||
          c.whyItWorked.toLowerCase().includes(term)
      );
    }

    return results;
  }, [search, selectedNiche, selectedGoal]);

  const hasActiveFilters = !!selectedNiche || !!selectedGoal || !!search.trim();
  const hasNoResults = hasActiveFilters && filtered.length === 0;
  const isEmptyLibrary = caseStudies.length === 0;

  const clearFilters = () => {
    setSelectedNiche("");
    setSelectedGoal("");
    setSearch("");
  };

  return (
    <>
      {/* Page Header */}
      <section className="page-header">
        <div className="container-site">
          <h1 className="heading-1 mb-3">Case Study Library</h1>
          <p className="body-lg max-w-2xl">
            Learn from winning TikTok content patterns used by Singapore creators. Each case
            study breaks down hooks, scripts, audience psychology, and conversion mechanics —
            so you can replicate what works and avoid what does not.
          </p>
          <div className="flex items-center gap-4 mt-4 text-sm text-surface-500">
            <div className="flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" />
              <span>{caseStudies.length} case studies</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ArrowUpRight className="w-4 h-4" />
              <span>{ALL_NICHES.filter((n) => caseStudies.some((c) => c.niche === n)).length} niches covered</span>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="border-b border-surface-200 bg-white sticky top-16 z-40">
        <div className="container-site py-4">
          <div className="flex flex-col lg:flex-row lg:items-center gap-4">
            {/* Search */}
            <div className="w-full lg:w-72 shrink-0">
              <SearchInput
                value={search}
                onChange={setSearch}
                placeholder="Search case studies..."
              />
            </div>

            {/* Niche filter chips */}
            <div className="flex-1 overflow-x-auto scrollbar-hide">
              <div className="flex items-center gap-2 min-w-max">
                <span className="caption shrink-0 mr-1">
                  <SlidersHorizontal className="w-3 h-3 inline mr-1" />
                  Niche
                </span>
                <button
                  onClick={() => setSelectedNiche("")}
                  className={selectedNiche === "" ? "chip-active" : "chip"}
                >
                  All
                </button>
                {ALL_NICHES.filter((n) => caseStudies.some((c) => c.niche === n)).map(
                  (niche) => (
                    <button
                      key={niche}
                      onClick={() =>
                        setSelectedNiche(selectedNiche === niche ? "" : niche)
                      }
                      className={
                        selectedNiche === niche ? "chip-active" : "chip"
                      }
                    >
                      {NICHE_LABELS[niche]}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Goal filter chips */}
            <div className="flex items-center gap-2 shrink-0 ml-auto">
              <span className="caption shrink-0">
                <SlidersHorizontal className="w-3 h-3 inline mr-1" />
                Goal
              </span>
              <button
                onClick={() => setSelectedGoal("")}
                className={selectedGoal === "" ? "chip-active" : "chip"}
              >
                All
              </button>
              {ALL_GOALS.map((goal) => (
                <button
                  key={goal}
                  onClick={() =>
                    setSelectedGoal(selectedGoal === goal ? "" : goal)
                  }
                  className={selectedGoal === goal ? "chip-active" : "chip"}
                >
                  {GOAL_LABELS[goal]}
                </button>
              ))}
            </div>

            {/* Clear all */}
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="btn-ghost text-xs px-3 py-1.5 shrink-0"
              >
                Clear all
              </button>
            )}
          </div>

          {/* Active filter summary */}
          {hasActiveFilters && (
            <div className="mt-3 flex items-center gap-2 text-sm text-surface-500">
              <span>
                Showing {filtered.length} of {caseStudies.length} case studies
              </span>
              {selectedNiche && (
                <span className="badge bg-brand-50 text-brand-700">
                  {NICHE_LABELS[selectedNiche]}
                  <button
                    onClick={() => setSelectedNiche("")}
                    className="ml-1.5 hover:text-brand-900"
                    aria-label={`Remove ${NICHE_LABELS[selectedNiche]} filter`}
                  >
                    <XCircle className="w-3 h-3" />
                  </button>
                </span>
              )}
              {selectedGoal && (
                <span className="badge bg-brand-50 text-brand-700">
                  {GOAL_LABELS[selectedGoal]}
                  <button
                    onClick={() => setSelectedGoal("")}
                    className="ml-1.5 hover:text-brand-900"
                    aria-label={`Remove ${GOAL_LABELS[selectedGoal]} filter`}
                  >
                    <XCircle className="w-3 h-3" />
                  </button>
                </span>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Case Study List */}
      <section className="section">
        <div className="container-site">
          {/* Empty state */}
          {(hasNoResults || isEmptyLibrary) && (
            <EmptyState
              hasActiveFilters={hasActiveFilters}
              onClear={clearFilters}
            />
          )}

          {/* Results */}
          {!hasNoResults && !isEmptyLibrary && (
            <div className="max-w-4xl mx-auto space-y-6">
              {filtered.map((cs) => (
                <CaseStudyCard key={cs.id} caseStudy={cs} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
