"use client";

import { use, useState } from "react";
import { products } from "@/data/products";
import type { Product } from "@/types";
import ScoreBar from "@/components/ui/ScoreBar";
import Badge from "@/components/ui/Badge";
import {
  scoreToLabel,
  formatTrendStatus,
  trendStatusColor,
  formatPriceBand,
  cn,
} from "@/lib/utils";
import {
  ArrowLeft,
  AlertCircle,
  Copy,
  Check,
  TrendingUp,
  Target,
  Users,
  Sparkles,
  Shield,
  Zap,
  Lightbulb,
  ThumbsUp,
  AlertTriangle,
  Info,
  Star,
  Play,
  Clock,
  MessageSquare,
  Link2,
  Share2,
  UserPlus,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  ShoppingBag,
  Camera,
  Film,
  Hash,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";

export default function ProductDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const product: Product | undefined = products.find((p) => p.slug === slug);

  // ─── Not Found ───
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-50">
        <div className="text-center px-4 py-20">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-surface-100 text-surface-400 mb-6">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h1 className="heading-2 mb-3">Product Not Found</h1>
          <p className="body-lg text-surface-500 mb-8 max-w-md mx-auto">
            We could not find the product you are looking for. It may have been
            removed or the link might be incorrect.
          </p>
          <Link
            href="/products"
            className="btn-primary inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface-50 min-h-screen">
      {/* ─── 1. Hero Header ─── */}
      <section className="page-header">
        <div className="container-site">
          {/* Back link */}
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm text-surface-500 hover:text-surface-700 transition-colors mb-6 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            Back to Products
          </Link>

          {/* Product name */}
          <h1 className="heading-1 mb-4 text-balance">{product.name}</h1>

          {/* Badges row */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <Badge variant="accent" size="md">
              {product.category.charAt(0).toUpperCase() +
                product.category.slice(1)}
            </Badge>
            <Badge
              variant={
                product.trendStatus === "hot"
                  ? "warning"
                  : product.trendStatus === "rising"
                    ? "success"
                    : product.trendStatus === "early"
                      ? "info"
                      : "default"
              }
              size="md"
            >
              <TrendingUp className="w-3 h-3 mr-1" />
              {formatTrendStatus(product.trendStatus)}
            </Badge>
            <Badge variant="outline" size="md">
              {formatPriceBand(product.priceBand)}
            </Badge>
          </div>

          {/* Target audience chips */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="caption text-surface-400">Target Audience:</span>
            {product.audience.map((a) => (
              <span
                key={a}
                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-brand-50 text-brand-700"
              >
                {a
                  .split("-")
                  .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                  .join(" ")}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="container-site py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ─── Main Content (2 cols) ─── */}
          <div className="lg:col-span-2 space-y-10">
            {/* ─── 2. Score Overview ─── */}
            <section>
              <h2 className="heading-3 mb-6 flex items-center gap-2">
                <Zap className="w-5 h-5 text-accent-amber" />
                Content Score Overview
              </h2>
              <div className="card p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <ScoreCard
                    icon={<Sparkles className="w-4 h-4" />}
                    label="Content Potential"
                    score={product.contentPotential}
                    tooltip="How well this product performs as TikTok content — hooks, visual appeal, shareability."
                  />
                  <ScoreCard
                    icon={<Target className="w-4 h-4" />}
                    label="Conversion Potential"
                    score={product.conversionPotential}
                    tooltip="Likelihood of driving purchases through affiliate links or TikTok Shop."
                  />
                  <ScoreCard
                    icon={<Users className="w-4 h-4" />}
                    label="Brand Collab Suitability"
                    score={product.brandCollabSuitability}
                    tooltip="How attractive this category is for paid brand partnerships."
                  />
                  <ScoreCard
                    icon={<ThumbsUp className="w-4 h-4" />}
                    label="Beginner Friendly"
                    score={product.beginnerFriendly}
                    tooltip="How easy it is for a new creator to make effective content for this product."
                  />
                  <ScoreCard
                    icon={<Star className="w-4 h-4" />}
                    label="SG Relevance"
                    score={product.sgRelevance}
                    tooltip="How relevant this product is to the Singapore market and audience."
                  />
                </div>
              </div>
            </section>

            {/* ─── 3. Why This Product ─── */}
            <section>
              <h2 className="heading-3 mb-4 flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-accent-amber" />
                Why This Product
              </h2>
              <div className="card p-6 space-y-5">
                <div>
                  <h3 className="heading-4 mb-2 text-brand-700">
                    Why It Is Promising
                  </h3>
                  <p className="body text-surface-600">
                    {product.whyPromising}
                  </p>
                </div>
                <div className="divider" />
                <div>
                  <h3 className="heading-4 mb-2 text-brand-700">
                    Recommended Creator Persona
                  </h3>
                  <p className="body text-surface-600">
                    {product.recommendedPersona}
                  </p>
                </div>
                <div className="divider" />
                <div>
                  <h3 className="heading-4 mb-2 text-brand-700">
                    Why Your Audience Will Care
                  </h3>
                  <p className="body text-surface-600">
                    {product.whyAudienceCare}
                  </p>
                </div>
              </div>
            </section>

            {/* ─── 4. Consumer Pain Points ─── */}
            <section>
              <h2 className="heading-3 mb-4 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-accent-rose" />
                Consumer Pain Points
              </h2>
              <div className="card p-6">
                <p className="body-sm text-surface-500 mb-4">
                  These are the real problems your audience faces. Address these
                  in your content to build instant rapport.
                </p>
                <ul className="space-y-3">
                  {product.consumerPainPoints.map((point, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center text-xs font-bold mt-0.5">
                        {i + 1}
                      </span>
                      <span className="body-sm text-surface-700">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* ─── 5. Content Scenarios & Shooting Guide ─── */}
            <section>
              <h2 className="heading-3 mb-2 flex items-center gap-2">
                <Film className="w-5 h-5 text-accent-violet" />
                Content Scenarios & Shooting Guide
              </h2>
              <p className="body-sm text-surface-500 mb-5">
                Each scenario includes hooks, camera shots, reference videos, and production tips — everything you need to shoot immediately. Tap to expand.
              </p>
              <div className="space-y-3">
                {product.contentAngles.map((angle, i) => (
                  <ScenarioCard key={i} angle={angle} index={i + 1} />
                ))}
              </div>
            </section>

            {/* ─── 6. Hook Lines ─── */}
            <section>
              <h2 className="heading-3 mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-accent-amber" />
                10 TikTok Hook Lines
              </h2>
              <p className="body-sm text-surface-500 mb-5">
                Swipe any of these hooks for your next video. The first 3
                seconds make or break your content on TikTok.
              </p>
              <div className="card p-6">
                <ol className="space-y-3">
                  {product.hookLines.map((hook, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-4 group hover:bg-surface-50 rounded-lg px-3 py-2 -mx-3 transition-colors"
                    >
                      <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-bold">
                        {i + 1}
                      </span>
                      <p className="body flex-1 text-surface-700">{hook}</p>
                      <button
                        onClick={() => navigator.clipboard.writeText(hook)}
                        className="flex-shrink-0 p-1.5 rounded-lg text-surface-400 hover:text-brand-600 hover:bg-brand-50 opacity-0 group-hover:opacity-100 transition-all"
                        title="Copy hook"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            {/* ─── 7. Title / Cover Text Directions ─── */}
            <section>
              <h2 className="heading-3 mb-4 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-accent-sky" />
                10 Title / Cover Text Directions
              </h2>
              <p className="body-sm text-surface-500 mb-5">
                These cover text ideas are designed to stop the scroll. Use them
                as text overlays on your video covers or as the first frame.
              </p>
              <div className="card p-6">
                <ol className="space-y-3">
                  {product.titleDirections.map((title, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-4 group hover:bg-surface-50 rounded-lg px-3 py-2 -mx-3 transition-colors"
                    >
                      <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center text-xs font-bold">
                        {i + 1}
                      </span>
                      <p className="body flex-1 text-surface-700 font-medium">
                        {title}
                      </p>
                      <button
                        onClick={() =>
                          navigator.clipboard.writeText(title)
                        }
                        className="flex-shrink-0 p-1.5 rounded-lg text-surface-400 hover:text-brand-600 hover:bg-brand-50 opacity-0 group-hover:opacity-100 transition-all"
                        title="Copy title"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            {/* ─── 8. Script Structures ─── */}
            <section>
              <h2 className="heading-3 mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-accent-emerald" />
                Script Structures
              </h2>
              <p className="body-sm text-surface-500 mb-5">
                Three proven script templates. Follow the flow, customise the
                words, and film with confidence.
              </p>
              <div className="space-y-4">
                {product.scriptStructures.map((script, i) => (
                  <div key={i} className="card p-6">
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <Badge variant="accent">{script.format}</Badge>
                      <Badge variant="outline">
                        <Clock className="w-3 h-3 mr-1" />
                        {script.duration}
                      </Badge>
                    </div>
                    <ul className="space-y-2 mb-4">
                      {script.flow.map((step, j) => (
                        <li
                          key={j}
                          className="flex items-start gap-3 body-sm"
                        >
                          <ChevronRight className="w-4 h-4 flex-shrink-0 mt-0.5 text-brand-400" />
                          <span className="text-surface-600">{step}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
                      <p className="caption text-amber-700 mb-0.5">
                        Production Notes
                      </p>
                      <p className="body-sm text-amber-800">{script.notes}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* ─── 9. CTA Suggestions ─── */}
            <section>
              <h2 className="heading-3 mb-4 flex items-center gap-2">
                <Target className="w-5 h-5 text-accent-rose" />
                CTA Suggestions
              </h2>
              <p className="body-sm text-surface-500 mb-5">
                Choose the right call-to-action based on your content goal. Each
                CTA is designed for a specific moment in your video.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {product.ctaSuggestions.map((cta, i) => (
                  <div key={i} className="card p-5 flex flex-col">
                    <div className="mb-3">
                      <CTABadge type={cta.type} />
                    </div>
                    <p className="body-sm text-surface-700 flex-1 mb-3 italic">
                      &ldquo;{cta.text}&rdquo;
                    </p>
                    <div className="bg-surface-50 rounded-lg px-3 py-2 border border-surface-200">
                      <p className="caption text-surface-400 mb-0.5">
                        When to use
                      </p>
                      <p className="text-xs text-surface-600">{cta.context}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* ─── 10. Best Format Recommendations ─── */}
            <section>
              <h2 className="heading-3 mb-4 flex items-center gap-2">
                <CheckCircleIcon />
                Best Format Recommendations
              </h2>
              <div className="card p-6">
                <ul className="space-y-3">
                  {product.bestFormatRecs.map((rec, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className="body text-surface-700">{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* ─── 11. Growth vs Conversion Strategy ─── */}
            <section>
              <h2 className="heading-3 mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-accent-emerald" />
                Growth vs Conversion Strategy
              </h2>
              <div className="card border-2 border-brand-200 bg-gradient-to-br from-brand-50/50 to-white p-6">
                <p className="body text-surface-700 leading-relaxed whitespace-pre-line">
                  {product.growthVsConversion}
                </p>
              </div>
            </section>

            {/* ─── 12. Brand Collab Angle ─── */}
            <section>
              <h2 className="heading-3 mb-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-accent-violet" />
                Brand Collab Angle
              </h2>
              <div className="card bg-gradient-to-br from-violet-50/50 to-white border-violet-200 p-6">
                <p className="body text-surface-700 leading-relaxed whitespace-pre-line">
                  {product.brandCollabAngle}
                </p>
              </div>
            </section>

            {/* ─── 13. What to Avoid ─── */}
            <section>
              <h2 className="heading-3 mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-accent-amber" />
                What to Avoid
              </h2>
              <div className="card border-amber-200 bg-amber-50/30 p-6">
                <ul className="space-y-3">
                  {product.whatToAvoid.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 flex-shrink-0 text-amber-500 mt-0.5" />
                      <span className="body-sm text-surface-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* ─── 14. Compliance Notes ─── */}
            <section>
              <h2 className="heading-3 mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-accent-amber" />
                Compliance Notes
              </h2>
              <div className="card border-2 border-amber-300 bg-amber-50 p-6">
                <div className="flex items-start gap-3 mb-3">
                  <Info className="w-5 h-5 flex-shrink-0 text-amber-600 mt-0.5" />
                  <p className="heading-4 text-amber-800">
                    Important: Read Before Posting
                  </p>
                </div>
                <p className="body-sm text-amber-800 leading-relaxed whitespace-pre-line">
                  {product.complianceNotes}
                </p>
              </div>
            </section>
          </div>

          {/* ─── Sidebar (1 col) ─── */}
          <div className="space-y-6">
            {/* Creator Niche Recommendations */}
            <div className="card p-5">
              <h3 className="heading-4 mb-3 flex items-center gap-2">
                <Users className="w-4 h-4 text-brand-600" />
                Best Creator Niches
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {product.recommendedCreatorNiche.map((niche) => (
                  <span key={niche} className="chip text-xs">
                    {niche.charAt(0).toUpperCase() + niche.slice(1)}
                  </span>
                ))}
              </div>
            </div>

            {/* Content Formats */}
            <div className="card p-5">
              <h3 className="heading-4 mb-3 flex items-center gap-2">
                <Play className="w-4 h-4 text-brand-600" />
                Recommended Formats
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {product.recommendedContentFormat.map((fmt) => (
                  <span key={fmt} className="chip text-xs">
                    {fmt
                      .split("-")
                      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                      .join(" ")}
                  </span>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="card p-5">
              <h3 className="heading-4 mb-3">Quick Stats</h3>
              <div className="space-y-3">
                <StatItem label="Category" value={product.category} />
                <StatItem
                  label="Price Band"
                  value={formatPriceBand(product.priceBand)}
                />
                <StatItem
                  label="Trend Status"
                  value={formatTrendStatus(product.trendStatus)}
                />
                <StatItem
                  label="Beginner Friendly"
                  value={`${product.beginnerFriendly}/10`}
                />
              </div>
            </div>

            {/* Share / Save */}
            <div className="card p-5">
              <h3 className="heading-4 mb-3">Explore More</h3>
              <Link
                href="/products"
                className="btn-secondary w-full justify-center"
              >
                Browse All Products
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Sub-components ───

// ─── Scenario Accordion Card ───

function ScenarioCard({
  angle,
  index,
}: {
  angle: {
    label: string;
    description: string;
    hookExample: string;
    hookVariants?: string[];
    shots?: { label: string; description: string; isWarning?: boolean }[];
    refVideos?: { creator: string; title: string; platform: string; learnNote: string; url?: string }[];
    hashtags?: string[];
    tips?: string[];
    warnings?: string[];
  };
  index: number;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="card overflow-hidden">
      {/* Header — always visible, clickable */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full p-5 flex items-center gap-4 text-left hover:bg-surface-50 transition-colors"
      >
        <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-brand-600 text-white flex items-center justify-center text-sm font-bold">
          {index}
        </span>
        <div className="flex-1 min-w-0">
          <h3 className="heading-4 text-surface-900">{angle.label}</h3>
          <p className="body-sm text-surface-500 line-clamp-1 mt-0.5">
            {angle.description}
          </p>
        </div>
        {open ? (
          <ChevronUp className="w-5 h-5 text-surface-400 flex-shrink-0" />
        ) : (
          <ChevronDown className="w-5 h-5 text-surface-400 flex-shrink-0" />
        )}
      </button>

      {/* Expanded body */}
      {open && (
        <div className="px-5 pb-5 border-t border-surface-100 pt-4 space-y-4 animate-fade-in">
          {/* Description */}
          <p className="body-sm text-surface-600">{angle.description}</p>

          {/* Hook Variants */}
          <div>
            <span className="lbl text-2xs font-bold text-brand-600 uppercase tracking-wider">Hooks</span>
            <div className="mt-2 space-y-2">
              {/* Primary hook */}
              <div className="bg-surface-50 border border-surface-200 rounded-lg p-3">
                <span className="text-2xs font-bold text-brand-500">PRIMARY</span>
                <p className="text-sm italic text-surface-700 mt-1 border-l-2 border-brand-300 pl-3">
                  {angle.hookExample}
                </p>
              </div>
              {/* Hook variants */}
              {angle.hookVariants?.map((hook, i) => (
                <div key={i} className="bg-surface-50 border border-surface-200 rounded-lg p-3">
                  <span className="text-2xs font-bold text-surface-400">
                    ALT {String.fromCharCode(66 + i)}
                  </span>
                  <p className="text-sm italic text-surface-700 mt-1 border-l-2 border-surface-300 pl-3">
                    {hook}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Suggested Shots */}
          {angle.shots && angle.shots.length > 0 && (
            <div>
              <span className="lbl text-2xs font-bold text-brand-600 uppercase tracking-wider flex items-center gap-1">
                <Camera className="w-3 h-3" /> Suggested Shots
              </span>
              <ul className="mt-2 space-y-1.5">
                {angle.shots.map((shot, i) => (
                  <li key={i} className="flex gap-2.5 text-sm text-surface-700">
                    <span
                      className={`w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5 ${
                        shot.isWarning ? "bg-accent-amber" : "bg-brand-500"
                      }`}
                    />
                    <span>
                      <strong>{shot.label}</strong>
                      {shot.isWarning && (
                        <span className="text-2xs text-accent-amber ml-1">★ KEY</span>
                      )}
                      <span className="text-surface-500"> — {shot.description}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Reference Videos */}
          {angle.refVideos && angle.refVideos.length > 0 && (
            <div>
              <span className="lbl text-2xs font-bold text-brand-600 uppercase tracking-wider flex items-center gap-1">
                <Film className="w-3 h-3" /> Reference Videos
              </span>
              <div className="mt-2 space-y-2">
                {angle.refVideos.map((ref, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 bg-surface-50 border border-surface-200 rounded-lg p-3 hover:border-brand-200 transition-colors"
                  >
                    <div className="w-10 h-8 rounded-md bg-brand-600 flex items-center justify-center flex-shrink-0">
                      <Play className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-surface-800">
                        {ref.creator} · {ref.title}
                      </p>
                      <p className="text-xs text-surface-400">{ref.platform}</p>
                      <p className="text-xs text-brand-600 font-medium mt-1 flex items-center gap-1">
                        <ExternalLink className="w-3 h-3" />
                        {ref.learnNote}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tips */}
          {angle.tips && angle.tips.length > 0 && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3.5">
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider flex items-center gap-1 mb-2">
                <Lightbulb className="w-3 h-3" /> Production Tips
              </span>
              <ul className="space-y-1">
                {angle.tips.map((tip, i) => (
                  <li key={i} className="text-xs text-emerald-800 flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Warnings */}
          {angle.warnings && angle.warnings.length > 0 && (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3.5">
              <span className="text-xs font-bold text-amber-700 uppercase tracking-wider flex items-center gap-1 mb-2">
                <AlertTriangle className="w-3 h-3" /> Warnings
              </span>
              <ul className="space-y-1">
                {angle.warnings.map((warn, i) => (
                  <li key={i} className="text-xs text-amber-800 flex items-start gap-2">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-500 flex-shrink-0 mt-0.5" />
                    {warn}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Hashtags */}
          {angle.hashtags && angle.hashtags.length > 0 && (
            <div>
              <span className="lbl text-2xs font-bold text-brand-600 uppercase tracking-wider flex items-center gap-1">
                <Hash className="w-3 h-3" /> Hashtags
              </span>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {angle.hashtags.map((tag, i) => (
                  <span
                    key={i}
                    className="inline-flex px-2.5 py-1 rounded-full text-2xs font-medium bg-brand-50 text-brand-700 border border-brand-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function ScoreCard({
  icon,
  label,
  score,
  tooltip,
}: {
  icon: React.ReactNode;
  label: string;
  score: number;
  tooltip: string;
}) {
  return (
    <div className="space-y-2" title={tooltip}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="text-surface-400">{icon}</span>
          <span className="text-sm font-medium text-surface-600">{label}</span>
        </div>
        <span
          className={cn(
            "text-xs font-semibold px-2 py-0.5 rounded-full",
            score >= 8
              ? "bg-emerald-100 text-emerald-700"
              : score >= 6
                ? "bg-sky-100 text-sky-700"
                : score >= 4
                  ? "bg-amber-100 text-amber-700"
                  : "bg-rose-100 text-rose-700"
          )}
        >
          {scoreToLabel(score)}
        </span>
      </div>
      <ScoreBar score={score} size="md" showLabel />
    </div>
  );
}

function CTABadge({
  type,
}: {
  type: "engagement" | "follow" | "click-link" | "comment" | "share" | "save";
}) {
  const config: Record<
    string,
    { icon: React.ReactNode; label: string; className: string }
  > = {
    engagement: {
      icon: <ThumbsUp className="w-3 h-3" />,
      label: "Engagement",
      className: "bg-violet-100 text-violet-700",
    },
    follow: {
      icon: <UserPlus className="w-3 h-3" />,
      label: "Follow",
      className: "bg-sky-100 text-sky-700",
    },
    "click-link": {
      icon: <Link2 className="w-3 h-3" />,
      label: "Click Link",
      className: "bg-emerald-100 text-emerald-700",
    },
    comment: {
      icon: <MessageSquare className="w-3 h-3" />,
      label: "Comment",
      className: "bg-amber-100 text-amber-700",
    },
    share: {
      icon: <Share2 className="w-3 h-3" />,
      label: "Share",
      className: "bg-rose-100 text-rose-700",
    },
    save: {
      icon: <Share2 className="w-3 h-3" />,
      label: "Save",
      className: "bg-teal-100 text-teal-700",
    },
  };

  const c = config[type] || config.engagement;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium",
        c.className
      )}
    >
      {c.icon}
      {c.label}
    </span>
  );
}

function CopyableText({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="flex items-start gap-2">
      <p className="body-sm text-surface-700 italic flex-1">{text}</p>
      <button
        onClick={handleCopy}
        className={cn(
          "flex-shrink-0 p-1.5 rounded-lg transition-all",
          copied
            ? "text-emerald-600 bg-emerald-50"
            : "text-surface-400 hover:text-brand-600 hover:bg-brand-50"
        )}
        title="Copy hook"
      >
        {copied ? (
          <Check className="w-4 h-4" />
        ) : (
          <Copy className="w-4 h-4" />
        )}
      </button>
    </div>
  );
}

function CheckCircleIcon() {
  return (
    <svg
      className="w-5 h-5 text-accent-emerald"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}

function StatItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-1.5 border-b border-surface-100 last:border-0">
      <span className="text-sm text-surface-500">{label}</span>
      <span className="text-sm font-medium text-surface-800 capitalize">
        {value}
      </span>
    </div>
  );
}
