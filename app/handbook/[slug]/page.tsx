import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle, BookOpen } from "lucide-react";
import { handbookArticles } from "@/data/handbook";
import Badge from "@/components/ui/Badge";
import { contentGoalColor, contentGoalLabel, formatReadTime } from "@/lib/utils";

/* ─── Label Helpers ─── */

function contentTypeLabel(type: string): string {
  const map: Record<string, string> = {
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
  return map[type] || type;
}

function nicheLabel(niche: string): string {
  const map: Record<string, string> = {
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
  return map[niche] || niche;
}

function creatorLevelLabel(level: string): string {
  const map: Record<string, string> = {
    "new-creator": "New Creator",
    "micro-kol": "Micro KOL",
    "mid-tier-creator": "Mid-Tier Creator",
  };
  return map[level] || level;
}

function funnelStageLabel(stage: string): string {
  const map: Record<string, string> = {
    awareness: "Awareness",
    consideration: "Consideration",
    conversion: "Conversion",
  };
  return map[stage] || stage;
}

function funnelVariant(stage: string): "info" | "warning" | "success" {
  const map: Record<string, "info" | "warning" | "success"> = {
    awareness: "info",
    consideration: "warning",
    conversion: "success",
  };
  return map[stage] || "info";
}

/* ─── Page Component ─── */

export default async function HandbookDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = handbookArticles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="min-h-screen">
        <div className="page-header">
          <div className="container-site">
            <Link
              href="/handbook"
              className="inline-flex items-center gap-1.5 body-sm text-surface-500 hover:text-surface-700 transition-colors mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Handbook
            </Link>
          </div>
        </div>

        <div className="container-site py-20">
          <div className="flex flex-col items-center justify-center text-center max-w-md mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-surface-100 flex items-center justify-center mb-5">
              <BookOpen className="w-7 h-7 text-surface-300" />
            </div>
            <h1 className="heading-2 text-surface-600">Article not found</h1>
            <p className="body mt-3 text-balance">
              The handbook article you are looking for does not exist or may have
              been moved. Browse all available articles below.
            </p>
            <Link href="/handbook" className="btn-primary mt-6 inline-flex">
              Browse Handbook
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* ─── Page Header ─── */}
      <div className="page-header">
        <div className="container-site">
          {/* Back link */}
          <Link
            href="/handbook"
            className="inline-flex items-center gap-1.5 body-sm text-surface-500 hover:text-surface-700 transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Handbook
          </Link>

          {/* Title */}
          <div className="max-w-3xl">
            <h1 className="heading-1 text-balance">{article.title}</h1>
          </div>

          {/* Meta Row */}
          <div className="flex flex-wrap items-center gap-2 mt-4">
            <span className={`badge ${contentGoalColor(article.contentGoal)}`}>
              {contentGoalLabel(article.contentGoal)}
            </span>
            <span className="badge bg-surface-100 text-surface-600">
              {contentTypeLabel(article.contentType)}
            </span>
            <span className="badge bg-surface-100 text-surface-600">
              {nicheLabel(article.niche)}
            </span>
            <Badge variant={funnelVariant(article.funnelStage)}>
              {funnelStageLabel(article.funnelStage)}
            </Badge>
            <span className="badge bg-surface-100 text-surface-600">
              {creatorLevelLabel(article.creatorLevel)}
            </span>
            <span className="caption text-surface-400 ml-1">
              {formatReadTime(article.readTime)}
            </span>
          </div>

          {/* Excerpt / Lede */}
          <div className="max-w-3xl mt-5">
            <p className="body-lg text-surface-600 text-balance leading-relaxed">
              {article.excerpt}
            </p>
          </div>
        </div>
      </div>

      {/* ─── Article Sections ─── */}
      <div className="section">
        <div className="container-site">
          <div className="max-w-3xl space-y-14">
            {article.sections.map((section, idx) => (
              <section key={idx}>
                <h3 className="heading-3 text-surface-900">
                  {section.heading}
                </h3>
                <p className="body-lg mt-3 text-surface-600 leading-relaxed">
                  {section.body}
                </p>

                {/* Tips */}
                {section.tips && section.tips.length > 0 && (
                  <div className="mt-5 pl-4 border-l-2 border-emerald-200 space-y-2.5">
                    {section.tips.map((tip, tipIdx) => (
                      <div
                        key={tipIdx}
                        className="flex items-start gap-2.5"
                      >
                        <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="body text-surface-700">{tip}</span>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* ─── Bottom CTA ─── */}
          <div className="max-w-3xl mt-20 pt-10 border-t border-surface-200">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h4 className="heading-4">Continue learning</h4>
                <p className="body-sm mt-1 text-surface-500">
                  Explore more content formats and strategies for Singapore
                  creators.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Link href="/handbook" className="btn-secondary">
                  <ArrowLeft className="w-4 h-4" />
                  Explore more articles
                </Link>
                <Link href="/templates" className="btn-primary">
                  Browse related templates
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
