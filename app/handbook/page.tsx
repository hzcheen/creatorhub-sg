"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { X, ArrowRight, BookOpen } from "lucide-react";
import { handbookArticles } from "@/data/handbook";
import Badge from "@/components/ui/Badge";
import SearchInput from "@/components/ui/SearchInput";
import { contentGoalColor, contentGoalLabel, formatReadTime } from "@/lib/utils";
import type { ContentGoal, ContentType, CreatorNiche, CreatorLevel, FunnelStage } from "@/types";

/* Filter option definitions */
const contentGoalOptions: { value: ContentGoal | ""; label: string }[] = [
  { value: "", label: "All Goals" },
  { value: "growth", label: "Growth" },
  { value: "conversion", label: "Conversion" },
  { value: "brand-collab", label: "Brand Collab" },
  { value: "ugc", label: "UGC" },
];

const contentTypeOptions: { value: ContentType | ""; label: string }[] = [
  { value: "", label: "All Types" },
  { value: "product-review", label: "Product Review" },
  { value: "first-impression", label: "First Impression" },
  { value: "comparison", label: "Comparison" },
  { value: "routine", label: "Routine" },
  { value: "problem-solution", label: "Problem-Solution" },
  { value: "demo", label: "Demo" },
  { value: "pov", label: "POV" },
  { value: "day-in-the-life", label: "Day in the Life" },
  { value: "listicle", label: "Listicle" },
  { value: "grwm", label: "GRWM" },
];

const nicheOptions: { value: CreatorNiche | ""; label: string }[] = [
  { value: "", label: "All Niches" },
  { value: "beauty", label: "Beauty" },
  { value: "skincare", label: "Skincare" },
  { value: "haircare", label: "Haircare" },
  { value: "fashion", label: "Fashion" },
  { value: "food", label: "Food" },
  { value: "home", label: "Home" },
  { value: "wellness", label: "Wellness" },
  { value: "gadgets", label: "Gadgets" },
  { value: "baby-family", label: "Baby & Family" },
  { value: "travel", label: "Travel" },
  { value: "lifestyle", label: "Lifestyle" },
];

const creatorLevelOptions: { value: CreatorLevel | ""; label: string }[] = [
  { value: "", label: "All Levels" },
  { value: "new-creator", label: "New Creator" },
  { value: "micro-kol", label: "Micro KOL" },
  { value: "mid-tier-creator", label: "Mid-Tier Creator" },
];

const funnelStageOptions: { value: FunnelStage | ""; label: string }[] = [
  { value: "", label: "All Stages" },
  { value: "awareness", label: "Awareness" },
  { value: "consideration", label: "Consideration" },
  { value: "conversion", label: "Conversion" },
];

function contentTypeLabel(type: ContentType): string {
  const map: Record<ContentType, string> = {
    "product-review": "Product Review",
    "first-impression": "First Impression",
    comparison: "Comparison",
    routine: "Routine",
    "problem-solution": "Problem-Solution",
    demo: "Demo",
    pov: "POV",
    "day-in-the-life": "Day in the Life",
    listicle: "Listicle",
    grwm: "GRWM",
  };
  return map[type];
}

function nicheLabel(niche: CreatorNiche): string {
  const map: Record<CreatorNiche, string> = {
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
  return map[niche];
}

function creatorLevelLabel(level: CreatorLevel): string {
  const map: Record<CreatorLevel, string> = {
    "new-creator": "New Creator",
    "micro-kol": "Micro KOL",
    "mid-tier-creator": "Mid-Tier Creator",
  };
  return map[level];
}

function funnelStageLabel(stage: FunnelStage): string {
  const map: Record<FunnelStage, string> = {
    awareness: "Awareness",
    consideration: "Consideration",
    conversion: "Conversion",
  };
  return map[stage];
}

function funnelVariant(stage: FunnelStage): "info" | "warning" | "success" {
  const map: Record<FunnelStage, "info" | "warning" | "success"> = {
    awareness: "info",
    consideration: "warning",
    conversion: "success",
  };
  return map[stage];
}

export default function HandbookPage() {
  const [search, setSearch] = useState("");
  const [contentGoal, setContentGoal] = useState<ContentGoal | "">("");
  const [contentType, setContentType] = useState<ContentType | "">("");
  const [niche, setNiche] = useState<CreatorNiche | "">("");
  const [creatorLevel, setCreatorLevel] = useState<CreatorLevel | "">("");
  const [funnelStage, setFunnelStage] = useState<FunnelStage | "">("");

  const filteredArticles = useMemo(() => {
    return handbookArticles.filter((article) => {
      const q = search.toLowerCase().trim();
      if (q) {
        const inTitle = article.title.toLowerCase().includes(q);
        const inExcerpt = article.excerpt.toLowerCase().includes(q);
        if (!inTitle && !inExcerpt) return false;
      }
      if (contentGoal && article.contentGoal !== contentGoal) return false;
      if (contentType && article.contentType !== contentType) return false;
      if (niche && article.niche !== niche) return false;
      if (creatorLevel && article.creatorLevel !== creatorLevel) return false;
      if (funnelStage && article.funnelStage !== funnelStage) return false;
      return true;
    });
  }, [search, contentGoal, contentType, niche, creatorLevel, funnelStage]);

  const hasActiveFilters =
    contentGoal !== "" ||
    contentType !== "" ||
    niche !== "" ||
    creatorLevel !== "" ||
    funnelStage !== "";

  const resetFilters = () => {
    setContentGoal("");
    setContentType("");
    setNiche("");
    setCreatorLevel("");
    setFunnelStage("");
    setSearch("");
  };

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <div className="page-header">
        <div className="container-site">
          <div className="max-w-2xl">
            <h1 className="heading-1">Content Handbook</h1>
            <p className="body-lg mt-3 text-balance">
              Master every TikTok content format with in-depth guides tailored for
              Singapore creators. From product reviews to GRWM videos, learn the
              structures, hooks, and strategies that drive real results.
            </p>
          </div>
        </div>
      </div>

      <div className="container-site py-10">
        <div className="space-y-5">
          <div className="flex items-center gap-4">
            <div className="flex-1 max-w-md">
              <SearchInput
                value={search}
                onChange={setSearch}
                placeholder="Search articles by title or topic..."
              />
            </div>
            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="btn-ghost text-sm gap-1.5"
              >
                <X className="w-3.5 h-3.5" />
                Reset filters
              </button>
            )}
          </div>

          <div className="flex items-start gap-3">
            <span className="caption w-28 shrink-0 pt-1.5 text-surface-500">
              Goal
            </span>
            <div className="flex flex-wrap gap-1.5">
              {contentGoalOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setContentGoal(opt.value)}
                  className={
                    contentGoal === opt.value ? "chip-active" : "chip"
                  }
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="caption w-28 shrink-0 pt-1.5 text-surface-500">
              Type
            </span>
            <div className="flex flex-wrap gap-1.5">
              {contentTypeOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setContentType(opt.value)}
                  className={
                    contentType === opt.value ? "chip-active" : "chip"
                  }
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-start gap-x-10 gap-y-3">
            <div className="flex items-start gap-3">
              <span className="caption w-20 shrink-0 pt-2 text-surface-500">
                Niche
              </span>
              <select
                value={niche}
                onChange={(e) => setNiche(e.target.value as CreatorNiche | "")}
                className="select w-40"
              >
                {nicheOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-start gap-3">
              <span className="caption w-24 shrink-0 pt-2 text-surface-500">
                Level
              </span>
              <div className="flex flex-wrap gap-1.5">
                {creatorLevelOptions.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setCreatorLevel(opt.value)}
                    className={
                      creatorLevel === opt.value ? "chip-active" : "chip"
                    }
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="caption w-24 shrink-0 pt-2 text-surface-500">
                Stage
              </span>
              <div className="flex flex-wrap gap-1.5">
                {funnelStageOptions.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setFunnelStage(opt.value)}
                    className={
                      funnelStage === opt.value ? "chip-active" : "chip"
                    }
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <p className="body-sm">
            Showing{" "}
            <span className="font-semibold text-surface-700 tabular-nums">
              {filteredArticles.length}
            </span>{" "}
            {filteredArticles.length === 1 ? "article" : "articles"}
            {hasActiveFilters && (
              <span className="text-surface-400">
                {" "}
                (filtered from {handbookArticles.length})
              </span>
            )}
          </p>
        </div>

        {filteredArticles.length > 0 ? (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article) => (
              <Link
                key={article.id}
                href={`/handbook/${article.slug}`}
                className="card-interactive group flex flex-col p-5"
              >
                <div className="flex flex-wrap items-center gap-1.5 mb-3">
                  <span
                    className={`badge ${contentGoalColor(article.contentGoal)}`}
                  >
                    {contentGoalLabel(article.contentGoal)}
                  </span>
                  <span className="badge bg-surface-100 text-surface-600">
                    {contentTypeLabel(article.contentType)}
                  </span>
                  <span className="badge bg-surface-100 text-surface-600">
                    {nicheLabel(article.niche)}
                  </span>
                </div>

                <h3 className="heading-4 group-hover:text-brand-600 transition-colors line-clamp-2">
                  {article.title}
                </h3>

                <p className="body-sm mt-2 line-clamp-3 flex-1">
                  {article.excerpt}
                </p>

                <div className="flex items-center justify-between mt-4 pt-3 border-t border-surface-100">
                  <div className="flex items-center gap-2">
                    <Badge variant={funnelVariant(article.funnelStage)}>
                      {funnelStageLabel(article.funnelStage)}
                    </Badge>
                    <span className="caption text-surface-400">
                      {formatReadTime(article.readTime)}
                    </span>
                  </div>
                  <span className="badge bg-surface-100 text-surface-600">
                    {creatorLevelLabel(article.creatorLevel)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="mt-20 flex flex-col items-center justify-center text-center py-16">
            <div className="w-16 h-16 rounded-2xl bg-surface-100 flex items-center justify-center mb-5">
              <BookOpen className="w-7 h-7 text-surface-300" />
            </div>
            <h3 className="heading-3 text-surface-600">No articles found</h3>
            <p className="body-sm mt-2 max-w-sm text-balance">
              No handbook articles match your current filters. Try adjusting your
              search criteria or resetting filters to browse all content.
            </p>
            {hasActiveFilters && (
              <button onClick={resetFilters} className="btn-secondary mt-5">
                Reset all filters
              </button>
            )}
          </div>
        )}

        {filteredArticles.length > 0 && (
          <div className="mt-16 py-10 border-t border-surface-200 text-center">
            <p className="body text-surface-500">
              Looking for ready-to-use content templates?
            </p>
            <Link href="/templates" className="btn-primary mt-3 inline-flex">
              Browse Templates
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
