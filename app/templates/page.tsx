"use client";

import { useState, useMemo, useCallback, useRef } from "react";
import {
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  X,
  FileText,
  MessageSquare,
  Users,
  Zap,
  Layers,
} from "lucide-react";
import { templates } from "@/data/templates";
import type { Template, TemplateCategory, TemplateFilters } from "@/types";
import Badge from "@/components/ui/Badge";
import SearchInput from "@/components/ui/SearchInput";
import { cn, contentGoalColor, contentGoalLabel } from "@/lib/utils";

// ─── Constants ───

const CATEGORIES: { value: TemplateCategory | ""; label: string }[] = [
  { value: "", label: "All" },
  { value: "hook", label: "Hook" },
  { value: "product-review", label: "Product Review" },
  { value: "first-impression", label: "First Impression" },
  { value: "problem-solution", label: "Problem-Solution" },
  { value: "comparison", label: "Comparison" },
  { value: "brand-collab", label: "Brand Collab" },
  { value: "soft-sell-cta", label: "Soft-Sell CTA" },
  { value: "affiliate", label: "Affiliate" },
  { value: "ugc-ad", label: "UGC Ad" },
  { value: "grwm", label: "GRWM" },
];

const GOALS: { value: "" | "growth" | "conversion" | "brand-collab" | "ugc"; label: string }[] = [
  { value: "", label: "All Goals" },
  { value: "growth", label: "Growth" },
  { value: "conversion", label: "Conversion" },
  { value: "brand-collab", label: "Brand Collab" },
  { value: "ugc", label: "UGC" },
];

const DIFFICULTIES: {
  value: "" | "beginner" | "intermediate" | "advanced";
  label: string;
}[] = [
  { value: "", label: "All Levels" },
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
];

const NICHE_OPTIONS = [
  "",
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
] as const;

const DIFFICULTY_VARIANT: Record<string, "info" | "warning" | "accent"> = {
  beginner: "info",
  intermediate: "warning",
  advanced: "accent",
};

// ─── Helpers ───

function categoryLabel(cat: TemplateCategory): string {
  const map: Record<TemplateCategory, string> = {
    hook: "Hook",
    "product-review": "Product Review",
    "first-impression": "First Impression",
    "problem-solution": "Problem-Solution",
    comparison: "Comparison",
    "brand-collab": "Brand Collab",
    "soft-sell-cta": "Soft-Sell CTA",
    affiliate: "Affiliate",
    "ugc-ad": "UGC Ad",
    grwm: "GRWM",
  };
  return map[cat] || cat;
}

function formatNiche(niche: string): string {
  return niche
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function buildTemplateCopy(t: Template): string {
  const lines: string[] = [];
  lines.push(`Template: ${t.name}`);
  lines.push(`Category: ${categoryLabel(t.category)} | Difficulty: ${t.difficulty}`);
  lines.push("");
  lines.push(`Best Use Case: ${t.bestUseCase}`);
  lines.push("");
  lines.push("Script Framework:");
  t.scriptFramework.forEach((step, i) => {
    lines.push(`  ${i + 1}. ${step}`);
  });
  lines.push("");
  lines.push("Hook Examples:");
  t.hookExamples.forEach((h) => {
    lines.push(`  - ${h}`);
  });
  lines.push("");
  lines.push("CTA Examples:");
  t.ctaExamples.forEach((c) => {
    lines.push(`  - ${c}`);
  });
  lines.push("");
  lines.push(`SG Audience Notes: ${t.sgAudienceNotes}`);
  lines.push("");
  lines.push(`Suitable Niches: ${t.suitableNiche.map(formatNiche).join(", ")}`);
  lines.push(`Suitable Goals: ${t.suitableGoals.map(contentGoalLabel).join(", ")}`);
  return lines.join("\n");
}

// ─── Expandable Section ───

function ExpandableSection({
  title,
  icon: Icon,
  defaultOpen = false,
  children,
}: {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-t border-surface-100">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-3 px-1 text-sm font-medium text-surface-600 hover:text-surface-900 transition-colors"
      >
        <span className="flex items-center gap-2">
          <Icon className="w-4 h-4 text-surface-400" />
          {title}
        </span>
        {open ? (
          <ChevronUp className="w-4 h-4 text-surface-400" />
        ) : (
          <ChevronDown className="w-4 h-4 text-surface-400" />
        )}
      </button>
      {open && <div className="pb-3 px-1">{children}</div>}
    </div>
  );
}

// ─── Template Card ───

function TemplateCard({
  template,
}: {
  template: Template;
}) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleCopy = useCallback(async () => {
    const text = buildTemplateCopy(template);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2000);
  }, [template]);

  return (
    <div className="card flex flex-col animate-fade-in">
      {/* Card Header */}
      <div className="p-5 pb-3">
        <div className="flex items-start justify-between gap-3 mb-3">
          <h4 className="heading-4">{template.name}</h4>
          <button
            onClick={handleCopy}
            className={cn(
              "btn-secondary flex-shrink-0 !px-3 !py-1.5 !text-xs !rounded-lg gap-1.5 transition-all",
              copied && "!bg-emerald-50 !text-emerald-700 !border-emerald-200"
            )}
            title="Copy template structure"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copy
              </>
            )}
          </button>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <Badge variant="default">{categoryLabel(template.category)}</Badge>
          <Badge variant={DIFFICULTY_VARIANT[template.difficulty]}>
            {template.difficulty.charAt(0).toUpperCase() + template.difficulty.slice(1)}
          </Badge>
        </div>

        {/* Best Use Case */}
        <p className="body-sm line-clamp-3 mb-3">{template.bestUseCase}</p>

        {/* Suitable Niches */}
        <div className="flex flex-wrap items-center gap-1.5 mb-3">
          <span className="caption text-surface-400">Niches:</span>
          {template.suitableNiche.slice(0, 4).map((niche) => (
            <span key={niche} className="chip text-2xs !px-2 !py-0.5">
              {formatNiche(niche)}
            </span>
          ))}
          {template.suitableNiche.length > 4 && (
            <span className="text-2xs text-surface-400">
              +{template.suitableNiche.length - 4}
            </span>
          )}
        </div>

        {/* Suitable Goals */}
        <div className="flex flex-wrap items-center gap-1.5 mb-3">
          <span className="caption text-surface-400">Goals:</span>
          {template.suitableGoals.map((goal) => (
            <span
              key={goal}
              className={cn(
                "badge text-2xs",
                contentGoalColor(goal)
              )}
            >
              {contentGoalLabel(goal)}
            </span>
          ))}
        </div>
      </div>

      {/* Expandable Sections */}
      <div className="px-5">
        <ExpandableSection
          title="Script Framework"
          icon={Layers}
        >
          <ol className="space-y-1.5">
            {template.scriptFramework.map((step, i) => (
              <li
                key={i}
                className="flex gap-2 text-sm text-surface-600"
              >
                <span className="font-semibold text-surface-400 min-w-[1.25rem]">
                  {i + 1}.
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </ExpandableSection>

        <ExpandableSection
          title={`Hook Examples (${template.hookExamples.length})`}
          icon={Zap}
        >
          <ul className="space-y-2">
            {template.hookExamples.map((hook, i) => (
              <li
                key={i}
                className="flex gap-2 text-sm"
              >
                <span className="text-brand-400 mt-0.5 flex-shrink-0 text-lg leading-none">&ldquo;</span>
                <span className="text-surface-600 italic leading-relaxed">{hook}</span>
                <span className="text-brand-400 mt-0.5 flex-shrink-0 self-end text-lg leading-none">&rdquo;</span>
              </li>
            ))}
          </ul>
        </ExpandableSection>

        <ExpandableSection
          title={`CTA Examples (${template.ctaExamples.length})`}
          icon={MessageSquare}
        >
          <ul className="space-y-2">
            {template.ctaExamples.map((cta, i) => (
              <li
                key={i}
                className="flex gap-2 text-sm"
              >
                <span className="text-accent-amber mt-0.5 flex-shrink-0 font-bold text-xs">
                  CTA
                </span>
                <span className="text-surface-600 leading-relaxed">{cta}</span>
              </li>
            ))}
          </ul>
        </ExpandableSection>
      </div>

      {/* SG Audience Notes — always visible */}
      <div className="mt-auto p-5 pt-3">
        <div className="bg-sky-50 border border-sky-200 rounded-xl p-3.5">
          <div className="flex items-start gap-2.5">
            <Users className="w-4 h-4 text-sky-500 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs font-semibold text-sky-700 mb-1">
                SG Audience Notes
              </p>
              <p className="text-xs text-sky-600 leading-relaxed">
                {template.sgAudienceNotes}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Empty State ───

function EmptyState({
  onClear,
}: {
  onClear: () => void;
}) {
  return (
    <div className="text-center py-20">
      <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-surface-100 flex items-center justify-center">
        <FileText className="w-8 h-8 text-surface-300" />
      </div>
      <h3 className="heading-3 mb-2">No templates found</h3>
      <p className="body-sm max-w-sm mx-auto mb-6">
        No templates match your current filters. Try adjusting your category,
        niche, goal, difficulty, or search query.
      </p>
      <button onClick={onClear} className="btn-secondary">
        Clear All Filters
      </button>
    </div>
  );
}

// ─── Main Page ───

export default function TemplatesPage() {
  const [filters, setFilters] = useState<TemplateFilters>({
    category: "",
    niche: "",
    goal: "",
    difficulty: "",
  });
  const [search, setSearch] = useState("");

  // ── Filter Handlers ──

  const setCategory = useCallback((cat: TemplateCategory | "") => {
    setFilters((prev) => ({ ...prev, category: cat }));
  }, []);

  const setNiche = useCallback(
    (niche: string) => {
      setFilters((prev) => ({
        ...prev,
        niche: niche as TemplateFilters["niche"],
      }));
    },
    []
  );

  const setGoal = useCallback((goal: "" | "growth" | "conversion" | "brand-collab" | "ugc") => {
    setFilters((prev) => ({
      ...prev,
      goal: prev.goal === goal ? "" : goal,
    }));
  }, []);

  const setDifficulty = useCallback(
    (diff: "" | "beginner" | "intermediate" | "advanced") => {
      setFilters((prev) => ({
        ...prev,
        difficulty: prev.difficulty === diff ? "" : diff,
      }));
    },
    []
  );

  const clearAll = useCallback(() => {
    setFilters({ category: "", niche: "", goal: "", difficulty: "" });
    setSearch("");
  }, []);

  // ── Filtered Templates ──

  const filtered = useMemo(() => {
    let result = templates;

    if (filters.category) {
      result = result.filter((t) => t.category === filters.category);
    }
    if (filters.niche) {
      result = result.filter((t) =>
        t.suitableNiche.includes(
          filters.niche as (typeof t.suitableNiche)[number]
        )
      );
    }
    if (filters.goal) {
      result = result.filter((t) =>
        t.suitableGoals.includes(
          filters.goal as (typeof t.suitableGoals)[number]
        )
      );
    }
    if (filters.difficulty) {
      result = result.filter((t) => t.difficulty === filters.difficulty);
    }
    if (search.trim()) {
      const q = search.toLowerCase().trim();
      result = result.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.bestUseCase.toLowerCase().includes(q) ||
          t.suitableNiche.some((n) => n.toLowerCase().includes(q)) ||
          t.category.toLowerCase().includes(q)
      );
    }

    return result;
  }, [filters, search]);

  const hasActiveFilters =
    filters.category ||
    filters.niche ||
    filters.goal ||
    filters.difficulty ||
    search.trim();

  return (
    <>
      {/* Header */}
      <section className="page-header">
        <div className="container-site">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center">
              <Layers className="w-5 h-5 text-brand-600" />
            </div>
            <h1 className="heading-2">Template Center</h1>
          </div>
          <p className="body-lg max-w-2xl">
            Ready-to-use TikTok script templates built for Singapore creators.
            Each template includes a complete script framework, hook examples,
            CTA suggestions, and SG-specific audience insights.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="border-b border-surface-200 bg-white sticky top-16 z-40">
        <div className="container-site py-4">
          <div className="space-y-4">
            {/* Category Chips */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setCategory(cat.value)}
                  className={cn(
                    "chip transition-colors",
                    filters.category === cat.value && "chip-active"
                  )}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Niche, Goal, Difficulty, Search Row */}
            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center flex-wrap">
              {/* Niche Dropdown */}
              <select
                value={filters.niche}
                onChange={(e) => setNiche(e.target.value)}
                className="select !w-auto min-w-[140px]"
              >
                <option value="">All Niches</option>
                {NICHE_OPTIONS.filter(Boolean).map((niche) => (
                  <option key={niche} value={niche}>
                    {formatNiche(niche)}
                  </option>
                ))}
              </select>

              {/* Goal Chips */}
              <div className="flex flex-wrap gap-1.5">
                {GOALS.map((g) => (
                  <button
                    key={g.value}
                    onClick={() =>
                      setGoal(
                        g.value as
                          | ""
                          | "growth"
                          | "conversion"
                          | "brand-collab"
                          | "ugc"
                      )
                    }
                    className={cn(
                      "chip transition-colors text-2xs !px-2.5 !py-1",
                      filters.goal === g.value && "chip-active"
                    )}
                  >
                    {g.label}
                  </button>
                ))}
              </div>

              {/* Difficulty Chips */}
              <div className="flex flex-wrap gap-1.5">
                {DIFFICULTIES.map((d) => (
                  <button
                    key={d.value}
                    onClick={() =>
                      setDifficulty(
                        d.value as
                          | ""
                          | "beginner"
                          | "intermediate"
                          | "advanced"
                      )
                    }
                    className={cn(
                      "chip transition-colors text-2xs !px-2.5 !py-1",
                      filters.difficulty === d.value && "chip-active"
                    )}
                  >
                    {d.label}
                  </button>
                ))}
              </div>

              {/* Search */}
              <div className="w-full sm:w-56">
                <SearchInput
                  value={search}
                  onChange={setSearch}
                  placeholder="Search templates..."
                />
              </div>

              {/* Clear All */}
              {hasActiveFilters && (
                <button
                  onClick={clearAll}
                  className="btn-ghost !text-xs !px-3 !py-1.5 text-surface-500 whitespace-nowrap"
                >
                  <X className="w-3.5 h-3.5" />
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-3 pt-3 border-t border-surface-100">
            <p className="text-sm text-surface-500">
              Showing{" "}
              <span className="font-semibold text-surface-700">
                {filtered.length}
              </span>{" "}
              {filtered.length === 1 ? "template" : "templates"}
              {hasActiveFilters && " matching filters"}
            </p>
          </div>
        </div>
      </section>

      {/* Template Cards Grid */}
      <section className="section">
        <div className="container-site">
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((template) => (
                <TemplateCard key={template.id} template={template} />
              ))}
            </div>
          ) : (
            <EmptyState onClear={clearAll} />
          )}
        </div>
      </section>
    </>
  );
}
