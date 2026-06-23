"use client";

import Link from "next/link";
import {
  Sparkles,
  TrendingUp,
  ArrowRight,
  BookOpen,
  Lightbulb,
  FileText,
  LayoutTemplate,
  Star,
  MapPin,
  Clock,
  Zap,
  ChevronRight,
  Users,
  Target,
  Award,
  Play,
  Wand2,
} from "lucide-react";
import { products } from "@/data/products";
import { caseStudies } from "@/data/cases";
import { templates } from "@/data/templates";
import { handbookArticles } from "@/data/handbook";
import Badge from "@/components/ui/Badge";
import { useLanguage } from "@/lib/LanguageContext";
import { contentGoalLabel, contentGoalColor } from "@/lib/utils";

const trendingProducts = products.slice(0, 3);
const previewCases = caseStudies.slice(0, 2);
const previewTemplates = templates.slice(0, 3);
const previewHandbook = handbookArticles.slice(0, 3);

function TrendBadge({ status }: { status: string }) {
  const labels: Record<string, string> = {
    hot: "Trending",
    rising: "Rising",
    evergreen: "Evergreen",
    seasonal: "Seasonal",
    early: "Early Signal",
  };
  const colors: Record<string, string> = {
    hot: "bg-rose-100 text-rose-700",
    rising: "bg-emerald-100 text-emerald-700",
    evergreen: "bg-sky-100 text-sky-700",
    seasonal: "bg-amber-100 text-amber-700",
    early: "bg-violet-100 text-violet-700",
  };
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${colors[status] || "bg-surface-100 text-surface-600"}`}
    >
      <TrendingUp className="w-3 h-3" />
      {labels[status] || status}
    </span>
  );
}

function SGBadge({ score }: { score: number }) {
  if (score >= 8) {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-brand-50 text-brand-700">
        <MapPin className="w-3 h-3" />
        High SG Relevance
      </span>
    );
  }
  return null;
}

export default function HomePage() {
  const { t, tb } = useLanguage();
  return (
    <div className="min-h-screen">
      {/* ──────────────────────────────────── */}
      {/* HERO SECTION                          */}
      {/* ──────────────────────────────────── */}
      <section className="relative overflow-hidden bg-white">
        {/* Subtle gradient background pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-brand-50/60 via-white to-surface-50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-100/30 via-transparent to-transparent" />

        <div className="relative container-site">
          <div className="pt-20 pb-16 md:pt-28 md:pb-24 lg:pt-32 lg:pb-28">
            <div className="max-w-3xl">
              {/* Eyebrow */}
              <div className="flex items-center gap-2 mb-6 animate-fade-in">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-brand-50 text-brand-700 border border-brand-200/60">
                  <Sparkles className="w-3 h-3" />
                  Anker CreatorHub SG
                </span>
                <span className="text-xs text-surface-400">
                  {t("Soundcore · Anker · eufy", "Soundcore · Anker · eufy")}
                </span>
              </div>

              {/* Main heading */}
              <h1 className="heading-1 mb-6 text-balance animate-slide-up">
                {t(
                  "TikTok Content Hub for Singapore",
                  "新加坡 TikTok 创作者"
                )}{" "}
                <span className="text-brand-600">
                  {t("Anker KOLs", "Anker KOL 内容中心")}
                </span>
              </h1>

              {/* Subtext */}
              <p className="body-lg max-w-2xl mb-8 text-balance animate-slide-up">
                {t(
                  "Discover trending Anker products — Soundcore, Anker, eufy. Get bilingual shooting guides, script templates, and content strategies built specifically for Singapore TikTok KOLs. Everything you need to create content that connects, converts, and grows your audience.",
                  "发现热门 Anker 产品——Soundcore、Anker、eufy。获取双语拍摄指南、脚本模板和为新加坡 TikTok KOL 量身定制的内容策略。创作有共鸣、能转化、涨粉的内容，所需的一切都在这里。"
                )}
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 animate-slide-up">
                <Link href="/products" className="btn-primary text-base px-6 py-3">
                  <Lightbulb className="w-4 h-4" />
                  {t("Explore Products", "浏览产品")}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/templates" className="btn-secondary text-base px-6 py-3">
                  <LayoutTemplate className="w-4 h-4" />
                  {t("Get Templates", "获取模板")}
                </Link>
              </div>

              {/* Social proof row */}
              <div className="flex flex-wrap items-center gap-6 mt-10 pt-8 border-t border-surface-200 animate-fade-in">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full bg-brand-100 border-2 border-white flex items-center justify-center"
                      >
                        <Users className="w-3.5 h-3.5 text-brand-600" />
                      </div>
                    ))}
                  </div>
                  <span className="body-sm">
                    <strong className="text-surface-900">Soundcore · Anker · eufy</strong>{" "}
                    {t("product lineup", "产品线全覆盖")}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <span className="body-sm">
                    <strong className="text-surface-900">5</strong>{" "}
                    {t("hero products with full shooting guides", "核心产品，完整拍摄指南")}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-brand-500" />
                  <span className="body-sm">
                    <strong className="text-surface-900">
                      {t("Updated weekly", "每周更新")}
                    </strong>{" "}
                    {t("with SG market insights", "新加坡市场洞察")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────── */}
      {/* WHAT TO CREATE THIS WEEK              */}
      {/* ──────────────────────────────────── */}
      <section className="section bg-surface-50">
        <div className="container-site">
          <div className="card overflow-hidden border-brand-200/60 bg-gradient-to-r from-brand-50/50 to-white">
            <div className="p-6 md:p-8 lg:p-10">
              <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="badge-sm bg-brand-600 text-white">
                      <Sparkles className="w-3 h-3 mr-1" />
                      What to Create This Week
                    </span>
                    <span className="caption">Week of June 22</span>
                  </div>
                  <h2 className="heading-3 mb-3">
                    SG Audiences Are Loving Honest Skincare Reviews Right Now
                  </h2>
                  <p className="body mb-4">
                    Skincare content tagged #sgtiktok is seeing 40% higher engagement
                    this month. Creators doing 7-day product tests with unfiltered
                    daily updates are seeing the highest completion rates. The key?
                    Show the journey, not just the result.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {["Before/After Review", "GRWM + Product", "7-Day Test Series"].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="chip border border-brand-200/60 bg-white"
                        >
                          {tag}
                        </span>
                      )
                    )}
                  </div>
                  <Link
                    href={`/products/${trendingProducts[0]?.slug || ""}`}
                    className="link inline-flex items-center gap-1 font-medium"
                  >
                    View this week&apos;s featured product
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className="lg:w-72 shrink-0">
                  <div className="bg-white rounded-xl p-5 border border-surface-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-brand-100 flex items-center justify-center">
                        <Target className="w-5 h-5 text-brand-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-surface-900">
                          Creator tip
                        </p>
                        <p className="caption">Format strategy</p>
                      </div>
                    </div>
                    <p className="body-sm">
                      Post your skincare review at 8pm SGT this Sunday. Sunday
                      evenings have the highest SG engagement rates and skincare
                      content performs best when audiences are in wind-down mode.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────── */}
      {/* TRENDING PRODUCTS                     */}
      {/* ──────────────────────────────────── */}
      <section className="section bg-white">
        <div className="container-site">
          <div className="flex items-end justify-between mb-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-rose-500" />
                <span className="caption text-rose-600">Trending Now</span>
              </div>
              <h2 className="heading-2">Trending Products for SG Creators</h2>
              <p className="body mt-2 max-w-xl">
                Products with high content potential, strong Singapore relevance,
                and proven TikTok engagement.
              </p>
            </div>
            <Link
              href="/products"
              className="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700 transition-colors"
            >
              View all products
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trendingProducts.map((product, index) => (
              <Link
                key={product.id}
                href={`/products/${product.slug}`}
                className="card card-interactive group flex flex-col"
              >
                <div className="p-6 flex flex-col flex-1">
                  {/* Header row */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="w-8 h-8 rounded-lg bg-surface-100 flex items-center justify-center text-sm font-semibold text-surface-500">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <Badge variant="outline" size="sm">
                        {product.category.charAt(0).toUpperCase() +
                          product.category.slice(1)}
                      </Badge>
                    </div>
                    <TrendBadge status={product.trendStatus} />
                  </div>

                  {/* Product name */}
                  <h3 className="heading-4 mb-2 group-hover:text-brand-600 transition-colors">
                    {product.name}
                  </h3>

                  {/* Why promising */}
                  <p className="body-sm mb-4 line-clamp-2 flex-1">
                    {product.whyPromising}
                  </p>

                  {/* Score bars */}
                  <div className="space-y-2 mb-3">
                    <div>
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="text-2xs text-surface-400 uppercase tracking-wider">
                          Content Potential
                        </span>
                        <span className="text-2xs font-medium text-emerald-600">
                          {product.contentPotential}/10
                        </span>
                      </div>
                      <div className="score-bar">
                        <div
                          className="score-bar-fill"
                          style={{
                            width: `${product.contentPotential * 10}%`,
                            backgroundColor: "#10b981",
                          }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="text-2xs text-surface-400 uppercase tracking-wider">
                          Conversion Potential
                        </span>
                        <span className="text-2xs font-medium text-sky-600">
                          {product.conversionPotential}/10
                        </span>
                      </div>
                      <div className="score-bar">
                        <div
                          className="score-bar-fill"
                          style={{
                            width: `${product.conversionPotential * 10}%`,
                            backgroundColor: "#0ea5e9",
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-3 border-t border-surface-100">
                    <SGBadge score={product.sgRelevance} />
                    <span className="text-2xs text-surface-400">
                      {product.priceBand === "$"
                        ? "Budget"
                        : product.priceBand === "$$"
                          ? "Mid-Range"
                          : "Premium"}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Mobile view all link */}
          <div className="mt-6 text-center sm:hidden">
            <Link href="/products" className="btn-secondary">
              View all products
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────── */}
      {/* CREATOR HANDBOOK                      */}
      {/* ──────────────────────────────────── */}
      <section className="section bg-surface-50">
        <div className="container-site">
          <div className="flex items-end justify-between mb-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <BookOpen className="w-5 h-5 text-brand-600" />
                <span className="caption">Learn & Grow</span>
              </div>
              <h2 className="heading-2">Creator Handbook</h2>
              <p className="body mt-2 max-w-xl">
                Expert guides, frameworks, and strategies built for Singapore
                TikTok creators at every stage.
              </p>
            </div>
            <Link
              href="/handbook"
              className="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700 transition-colors"
            >
              Browse handbook
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {previewHandbook.map((article) => (
              <Link
                key={article.id}
                href={`/handbook/${article.slug}`}
                className="card card-interactive group flex flex-col"
              >
                <div className="p-6 flex flex-col flex-1">
                  {/* Goal badge */}
                  <div className="flex items-center gap-2 mb-3">
                    <span
                      className={`badge-sm ${contentGoalColor(article.contentGoal)}`}
                    >
                      {contentGoalLabel(article.contentGoal)}
                    </span>
                    <span className="caption">{article.creatorLevel === "new-creator" ? "New Creator" : article.creatorLevel === "micro-kol" ? "Micro KOL" : "Mid-Tier"}</span>
                  </div>

                  {/* Title */}
                  <h3 className="heading-4 mb-2 group-hover:text-brand-600 transition-colors">
                    {article.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="body-sm mb-4 line-clamp-2 flex-1">
                    {article.excerpt}
                  </p>

                  {/* Read time */}
                  <div className="flex items-center gap-1.5 pt-3 border-t border-surface-100">
                    <Clock className="w-3.5 h-3.5 text-surface-400" />
                    <span className="text-xs text-surface-400">
                      {article.readTime} min read
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Mobile view all link */}
          <div className="mt-6 text-center sm:hidden">
            <Link href="/handbook" className="btn-secondary">
              Browse handbook
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────── */}
      {/* WINNING CASES                         */}
      {/* ──────────────────────────────────── */}
      <section className="section bg-white">
        <div className="container-site">
          <div className="flex items-end justify-between mb-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Award className="w-5 h-5 text-amber-600" />
                <span className="caption text-amber-700">Winning Cases</span>
              </div>
              <h2 className="heading-2">What&apos;s Working for SG Creators</h2>
              <p className="body mt-2 max-w-xl">
                Real creator success stories with breakdowns you can learn from
                and replicate.
              </p>
            </div>
            <Link
              href="/cases"
              className="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700 transition-colors"
            >
              View all cases
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {previewCases.map((c, index) => (
              <Link
                key={c.id}
                href={`/cases/${c.slug}`}
                className="card card-interactive group overflow-hidden"
              >
                {/* Top accent bar */}
                <div
                  className={`h-1 ${index === 0 ? "bg-brand-600" : "bg-accent-violet"}`}
                />
                <div className="p-6 md:p-8">
                  {/* Category row */}
                  <div className="flex items-center gap-2 mb-4">
                    <Badge variant="accent" size="sm">
                      {c.niche.charAt(0).toUpperCase() + c.niche.slice(1)}
                    </Badge>
                    <Badge variant="outline" size="sm">
                      {c.creatorType.split(" ").slice(0, 3).join(" ")}
                    </Badge>
                  </div>

                  {/* Title */}
                  <h3 className="heading-3 mb-3 group-hover:text-brand-600 transition-colors">
                    {c.title}
                  </h3>

                  {/* Why it worked */}
                  <p className="body-sm mb-4 line-clamp-2">
                    {c.whyItWorked}
                  </p>

                  {/* Key takeaways */}
                  <div className="mb-4">
                    <p className="text-xs font-medium text-surface-500 uppercase tracking-wider mb-2">
                      What you can replicate
                    </p>
                    <ul className="space-y-1">
                      {c.whatCanReplicate.slice(0, 3).map((item, i) => (
                        <li
                          key={i}
                          className="text-sm text-surface-600 flex items-start gap-2"
                        >
                          <span className="text-brand-500 mt-0.5 shrink-0">
                            <ChevronRight className="w-3.5 h-3.5" />
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* SG note */}
                  <div className="flex items-start gap-2 p-3 rounded-lg bg-brand-50/60 border border-brand-100/60">
                    <MapPin className="w-4 h-4 text-brand-500 mt-0.5 shrink-0" />
                    <p className="text-xs text-brand-700">{c.sgRelevanceNote}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Mobile view all link */}
          <div className="mt-6 text-center lg:hidden">
            <Link href="/cases" className="btn-secondary">
              View all cases
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────── */}
      {/* READY-MADE TEMPLATES                  */}
      {/* ──────────────────────────────────── */}
      <section className="section bg-surface-50">
        <div className="container-site">
          <div className="flex items-end justify-between mb-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <LayoutTemplate className="w-5 h-5 text-brand-600" />
                <span className="caption">Ready-Made Templates</span>
              </div>
              <h2 className="heading-2">Script Templates That Convert</h2>
              <p className="body mt-2 max-w-xl">
                Proven video structures with hooks, workflows, and CTAs designed
                for Singapore TikTok audiences.
              </p>
            </div>
            <Link
              href="/templates"
              className="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700 transition-colors"
            >
              View all templates
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {previewTemplates.map((template) => (
              <Link
                key={template.id}
                href={`/templates/${template.slug}`}
                className="card card-interactive group flex flex-col"
              >
                <div className="p-6 flex flex-col flex-1">
                  {/* Difficulty badge */}
                  <div className="flex items-center gap-2 mb-3">
                    <Badge
                      variant={
                        template.difficulty === "beginner"
                          ? "success"
                          : template.difficulty === "intermediate"
                            ? "warning"
                            : "info"
                      }
                      size="sm"
                    >
                      {template.difficulty === "beginner"
                        ? "Beginner"
                        : template.difficulty === "intermediate"
                          ? "Intermediate"
                          : "Advanced"}
                    </Badge>
                    <Badge variant="outline" size="sm">
                      {template.category
                        .split("-")
                        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                        .join(" ")}
                    </Badge>
                  </div>

                  {/* Name */}
                  <h3 className="heading-4 mb-2 group-hover:text-brand-600 transition-colors">
                    {template.name}
                  </h3>

                  {/* Best use case */}
                  <p className="body-sm mb-4 line-clamp-2 flex-1">
                    {template.bestUseCase}
                  </p>

                  {/* Framework preview */}
                  <div className="mb-3 p-3 rounded-lg bg-surface-50 border border-surface-200">
                    <p className="text-2xs text-surface-400 uppercase tracking-wider mb-1.5">
                      Script Framework
                    </p>
                    <p className="text-xs text-surface-600 line-clamp-2">
                      {template.scriptFramework.slice(0, 2).join(" ")}
                    </p>
                  </div>

                  {/* Hook examples count */}
                  <div className="flex items-center justify-between pt-3 border-t border-surface-100">
                    <span className="text-xs text-surface-400">
                      {template.hookExamples.length} hooks included
                    </span>
                    <Play className="w-4 h-4 text-surface-300 group-hover:text-brand-500 transition-colors" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Mobile view all link */}
          <div className="mt-6 text-center sm:hidden">
            <Link href="/templates" className="btn-secondary">
              View all templates
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────── */}
      {/* FINAL CTA                             */}
      {/* ──────────────────────────────────── */}
      <section className="section bg-surface-900 relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-600 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-400 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
        </div>

        <div className="container-site relative">
          <div className="max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/10 mb-6">
              <Sparkles className="w-4 h-4 text-brand-300" />
              <span className="text-sm text-surface-300">
                Your content strategy starts here
              </span>
            </div>

            <h2 className="heading-1 text-white mb-4 text-balance">
              Start Creating Better Content Today
            </h2>

            <p className="text-lg text-surface-300 mb-8 max-w-lg mx-auto text-balance">
              Get personalised content recommendations based on your niche,
              audience, and goals. Built by creators, for creators in Singapore.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/generator" className="btn-accent text-base px-8 py-3.5">
                <Wand2 className="w-4 h-4" />
                Get Your Content Plan
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/handbook" className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-medium text-sm transition-all duration-200 text-white/80 hover:text-white hover:bg-white/10 border border-white/20">
                <BookOpen className="w-4 h-4" />
                Read the Handbook
              </Link>
            </div>

            {/* Bottom trust signals */}
            <div className="flex flex-wrap items-center justify-center gap-6 mt-10 pt-8 border-t border-white/10">
              {[
                { label: "SG-focused insights", icon: MapPin },
                { label: "Updated weekly", icon: Clock },
                { label: "Proven frameworks", icon: Award },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <item.icon className="w-4 h-4 text-surface-400" />
                  <span className="text-sm text-surface-400">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────── */}
      {/* QUICK LINKS BAR                       */}
      {/* ──────────────────────────────────── */}
      <section className="bg-white border-t border-surface-200">
        <div className="container-site">
          <div className="py-10 flex flex-wrap items-center justify-between gap-4">
            <p className="body-sm text-surface-400">
              Everything you need to grow as a Singapore TikTok creator, in one place.
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                { label: "Handbook", href: "/handbook", icon: BookOpen },
                { label: "Products", href: "/products", icon: Lightbulb },
                { label: "Generator", href: "/generator", icon: Wand2 },
                { label: "Cases", href: "/cases", icon: FileText },
                { label: "Templates", href: "/templates", icon: LayoutTemplate },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="chip hover:bg-surface-200 transition-colors"
                >
                  <item.icon className="w-3.5 h-3.5" />
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
