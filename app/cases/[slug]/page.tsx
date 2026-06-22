import { getCaseStudyBySlug } from "@/data/cases";
import Badge from "@/components/ui/Badge";
import {
  ArrowLeft,
  Lightbulb,
  Film,
  ListOrdered,
  Users,
  Zap,
  CheckCircle2,
  XCircle,
  MapPin,
  BookOpen,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";

// ─── Constants (matching the list page) ───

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

// ─── Page ───

export default async function CaseStudyDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const caseStudy = getCaseStudyBySlug(slug);

  // ─── Not Found ───
  if (!caseStudy) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-50">
        <div className="text-center px-4 py-20">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-surface-100 text-surface-400 mb-6">
            <BookOpen className="w-8 h-8" />
          </div>
          <h1 className="heading-2 mb-3">Case Study Not Found</h1>
          <p className="body-lg text-surface-500 mb-8 max-w-md mx-auto">
            We could not find the case study you are looking for. It may have been
            removed or the link might be incorrect.
          </p>
          <Link
            href="/cases"
            className="btn-primary inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Case Studies
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface-50 min-h-screen">
      {/* ─── Header ─── */}
      <section className="page-header">
        <div className="container-site">
          {/* Back link */}
          <Link
            href="/cases"
            className="inline-flex items-center gap-1.5 text-sm text-surface-500 hover:text-surface-700 transition-colors mb-6 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            Back to Case Studies
          </Link>

          {/* Title */}
          <h1 className="heading-1 mb-4 text-balance">{caseStudy.title}</h1>

          {/* Meta badges */}
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="info" size="md">
              {NICHE_LABELS[caseStudy.niche] || caseStudy.niche}
            </Badge>
            <Badge variant="outline" size="md">
              {caseStudy.creatorType}
            </Badge>
            <Badge variant={GOAL_VARIANTS[caseStudy.goal] || "default"} size="md">
              {GOAL_LABELS[caseStudy.goal] || caseStudy.goal}
            </Badge>
          </div>
        </div>
      </section>

      {/* ─── Body ─── */}
      <div className="container-site py-10">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* ─── Why It Worked ─── */}
          <section className="card overflow-hidden border-l-4 border-l-brand-500">
            <div className="bg-brand-50/60 rounded-xl p-5 md:p-6 border border-brand-100">
              <div className="flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-brand-500 mt-0.5 shrink-0" />
                <div>
                  <h2 className="heading-2 mb-2 text-brand-800">Why It Worked</h2>
                  <p className="body-lg text-surface-700 leading-relaxed">
                    {caseStudy.whyItWorked}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ─── Hook Breakdown ─── */}
          <section className="bg-surface-50 rounded-xl p-5 md:p-6 border border-surface-200">
            <div className="flex items-start gap-3">
              <Film className="w-5 h-5 text-accent-rose mt-0.5 shrink-0" />
              <div>
                <h2 className="heading-3 mb-2">Hook Breakdown</h2>
                <p className="body whitespace-pre-line leading-relaxed">
                  {caseStudy.hookBreakdown}
                </p>
              </div>
            </div>
          </section>

          {/* ─── Script Structure ─── */}
          <section className="bg-surface-50 rounded-xl p-5 md:p-6 border border-surface-200">
            <div className="flex items-start gap-3">
              <ListOrdered className="w-5 h-5 text-accent-violet mt-0.5 shrink-0" />
              <div>
                <h2 className="heading-3 mb-2">Script Structure</h2>
                <p className="body whitespace-pre-line leading-relaxed">
                  {caseStudy.scriptStructure}
                </p>
              </div>
            </div>
          </section>

          {/* ─── Audience Trigger ─── */}
          <section className="bg-surface-50 rounded-xl p-5 md:p-6 border border-surface-200">
            <div className="flex items-start gap-3">
              <Users className="w-5 h-5 text-accent-sky mt-0.5 shrink-0" />
              <div>
                <h2 className="heading-3 mb-2">Audience Trigger</h2>
                <p className="body leading-relaxed">{caseStudy.audienceTrigger}</p>
              </div>
            </div>
          </section>

          {/* ─── Conversion Trigger ─── */}
          <section className="bg-surface-50 rounded-xl p-5 md:p-6 border border-surface-200">
            <div className="flex items-start gap-3">
              <Zap className="w-5 h-5 text-accent-amber mt-0.5 shrink-0" />
              <div>
                <h2 className="heading-3 mb-2">Conversion Trigger</h2>
                <p className="body leading-relaxed">
                  {caseStudy.conversionTrigger}
                </p>
              </div>
            </div>
          </section>

          {/* ─── What to Replicate ─── */}
          <section>
            <h2 className="heading-2 mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              What to Replicate
            </h2>
            <div className="card p-5 md:p-6">
              <ul className="space-y-3">
                {caseStudy.whatCanReplicate.map((item, i) => (
                  <li key={i} className="body flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 shrink-0" />
                    <span className="text-surface-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* ─── What NOT to Copy ─── */}
          <section>
            <h2 className="heading-2 mb-4 flex items-center gap-2">
              <XCircle className="w-5 h-5 text-rose-500" />
              What NOT to Copy
            </h2>
            <div className="card p-5 md:p-6 border-rose-200 bg-rose-50/30">
              <ul className="space-y-3">
                {caseStudy.whatNotToCopy.map((item, i) => (
                  <li key={i} className="body flex items-start gap-3">
                    <XCircle className="w-5 h-5 text-rose-400 mt-0.5 shrink-0" />
                    <span className="text-surface-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* ─── SG Relevance Note ─── */}
          <section>
            <div className="relative bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-5 md:p-6 border border-amber-200">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
                <div>
                  <h2 className="heading-3 mb-2 text-amber-800">
                    SG Relevance Note
                  </h2>
                  <p className="body text-surface-700 leading-relaxed">
                    {caseStudy.sgRelevanceNote}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ─── Bottom Navigation ─── */}
          <section className="pt-6 border-t border-surface-200">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <Link
                href="/cases"
                className="btn-secondary inline-flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Case Studies
              </Link>
              <Link
                href="/products"
                className="btn-ghost inline-flex items-center gap-1.5 text-sm text-surface-500 hover:text-surface-700 transition-colors"
              >
                Explore Products for Creators
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
