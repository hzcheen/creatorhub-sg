"use client";

import { useState, useCallback } from "react";
import {
  Sparkles,
  Copy,
  Check,
  AlertTriangle,
  Wand2,
  Lightbulb,
  Target,
  Megaphone,
  ListChecks,
  Send,
  Calendar,
  UserCheck,
  ChevronDown,
} from "lucide-react";
import { generateRecommendation } from "@/lib/utils";
import type {
  GeneratorInput,
  GeneratorOutput,
  CreatorNiche,
  FollowerSize,
  AudienceType,
  ContentGoal,
  ProductCategory,
  ContentFormat,
  PostingFrequency,
  Language,
} from "@/types";

// ─── Select Options ───

const creatorNicheOptions: { value: CreatorNiche | ""; label: string }[] = [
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

const followerSizeOptions: { value: FollowerSize | ""; label: string }[] = [
  { value: "under-1k", label: "Under 1K" },
  { value: "1k-5k", label: "1K-5K" },
  { value: "5k-20k", label: "5K-20K" },
  { value: "20k-50k", label: "20K-50K" },
  { value: "50k-100k", label: "50K-100K" },
  { value: "100k-plus", label: "100K+" },
];

const audienceTypeOptions: { value: AudienceType | ""; label: string }[] = [
  { value: "gen-z", label: "Gen Z" },
  { value: "millennials", label: "Millennials" },
  { value: "working-adults", label: "Working Adults" },
  { value: "students", label: "Students" },
  { value: "young-parents", label: "Young Parents" },
  { value: "beauty-enthusiasts", label: "Beauty Enthusiasts" },
  { value: "fitness-active", label: "Fitness/Active" },
  { value: "homebody", label: "Homebody" },
  { value: "budget-conscious", label: "Budget-Conscious" },
];

const goalOptions: { value: ContentGoal | ""; label: string }[] = [
  { value: "growth", label: "Growth" },
  { value: "conversion", label: "Conversion" },
  { value: "brand-collab", label: "Brand Collab" },
  { value: "ugc", label: "UGC" },
];

const productCategoryOptions: { value: ProductCategory | ""; label: string }[] = [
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
];

const contentStyleOptions: { value: ContentFormat | ""; label: string }[] = [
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
  { value: "tutorial", label: "Tutorial" },
  { value: "unboxing", label: "Unboxing" },
];

const postingFrequencyOptions: { value: PostingFrequency | ""; label: string }[] = [
  { value: "1-3x-week", label: "1-3x per week" },
  { value: "daily", label: "Daily" },
  { value: "2-3x-day", label: "2-3x per day" },
  { value: "occasional", label: "Occasional" },
];

const languageOptions: { value: Language | ""; label: string }[] = [
  { value: "english", label: "English" },
  { value: "mixed-en-cn", label: "Mixed EN-CN (Singlish-friendly)" },
  { value: "singlish-friendly", label: "English Only (Formal)" },
];

// ─── Constants ───

const FACE_SOMETIMES = "__sometimes__" as const;

// ─── Initial Form State ───

const initialForm: GeneratorInput = {
  creatorNiche: "",
  followerSize: "",
  audienceType: "",
  goal: "",
  productCategory: "",
  preferredContentStyle: "",
  postingFrequency: "",
  comfortableShowingFace: null,
  language: "",
};

// ─── Helpers ───

function formatStrategyAsText(results: GeneratorOutput): string {
  const lines = [
    "CREATOR CONTENT STRATEGY",
    "========================\n",
    "RECOMMENDED DIRECTION:",
    results.recommendedDirection,
    "",
    "RECOMMENDED PRODUCT ANGLE:",
    results.recommendedProductAngle,
    "",
    "SUGGESTED HOOK:",
    results.suggestedHook,
    "",
    "SUGGESTED CONTENT STRUCTURE:",
    results.suggestedStructure
      .map((s, i) => `  ${i + 1}. ${s}`)
      .join("\n"),
    "",
    "SUGGESTED CTA:",
    results.suggestedCTA,
    "",
    "SUGGESTED POSTING STRATEGY:",
    results.suggestedPostingStrategy,
    "",
    "WEEKLY CONTENT MIX:",
    results.weeklyContentMix
      .map((item) => `  - ${item}`)
      .join("\n"),
    "",
    "DO NOT DO:",
    results.doNotDo
      .map((item) => `  - ${item}`)
      .join("\n"),
    "",
    "PERSONA MATCH:",
    results.personaMatch,
  ];
  return lines.join("\n");
}

// ─── Select Field Component ───

function SelectField({
  label,
  id,
  value,
  options,
  onChange,
  placeholder = "Select an option...",
}: {
  label: string;
  id: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-surface-700 mb-1.5">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="select pr-10"
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400 pointer-events-none" />
      </div>
    </div>
  );
}

// ─── Page Component ───

export default function GeneratorPage() {
  const [form, setForm] = useState<GeneratorInput>(initialForm);
  const [results, setResults] = useState<GeneratorOutput | null>(null);
  const [copiedHook, setCopiedHook] = useState(false);
  const [copiedStrategy, setCopiedStrategy] = useState(false);
  const [faceComfort, setFaceComfort] = useState<string>("");

  const updateField = useCallback(
    (field: keyof GeneratorInput, value: string | boolean | null) => {
      setForm((prev) => ({ ...prev, [field]: value }));
    },
    [],
  );

  const handleFaceChange = useCallback(
    (raw: string) => {
      setFaceComfort(raw);
      if (raw === FACE_SOMETIMES) {
        updateField("comfortableShowingFace", null);
      } else if (raw === "true") {
        updateField("comfortableShowingFace", true);
      } else if (raw === "false") {
        updateField("comfortableShowingFace", false);
      }
    },
    [updateField],
  );

  const handleGenerate = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const result = generateRecommendation(form);
      setResults(result);
    },
    [form],
  );

  const handleCopyHook = useCallback(async () => {
    if (!results) return;
    try {
      await navigator.clipboard.writeText(results.suggestedHook);
      setCopiedHook(true);
      setTimeout(() => setCopiedHook(false), 2000);
    } catch {
      // fallback silently
    }
  }, [results]);

  const handleCopyStrategy = useCallback(async () => {
    if (!results) return;
    try {
      await navigator.clipboard.writeText(formatStrategyAsText(results));
      setCopiedStrategy(true);
      setTimeout(() => setCopiedStrategy(false), 2000);
    } catch {
      // fallback silently
    }
  }, [results]);

  return (
    <>
      {/* ─── Page Header ─── */}
      <section className="page-header">
        <div className="container-site">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center">
              <Wand2 className="w-5 h-5 text-brand-600" />
            </div>
            <h1 className="heading-2">Creator Recommendation Generator</h1>
          </div>
          <p className="body-lg mt-2 max-w-2xl">
            Describe your creator profile and goals to get a personalized TikTok
            content strategy built for Singapore audiences. Tailored hooks,
            structures, CTA angles, and posting cadence recommendations.
          </p>
        </div>
      </section>

      {/* ─── Main Content ─── */}
      <section className="section">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* ─── FORM (Left Column) ─── */}
            <div className="card p-6 md:p-8">
              <form onSubmit={handleGenerate} className="space-y-6">
                {/* Creator Niche */}
                <SelectField
                  label="Creator Niche"
                  id="creatorNiche"
                  value={form.creatorNiche}
                  options={creatorNicheOptions as { value: string; label: string }[]}
                  onChange={(v) => updateField("creatorNiche", v)}
                  placeholder="Select your niche..."
                />

                {/* Follower Size */}
                <SelectField
                  label="Follower Size"
                  id="followerSize"
                  value={form.followerSize}
                  options={followerSizeOptions as { value: string; label: string }[]}
                  onChange={(v) => updateField("followerSize", v)}
                  placeholder="Select follower range..."
                />

                {/* Audience Type */}
                <SelectField
                  label="Audience Type"
                  id="audienceType"
                  value={form.audienceType}
                  options={audienceTypeOptions as { value: string; label: string }[]}
                  onChange={(v) => updateField("audienceType", v)}
                  placeholder="Select audience profile..."
                />

                {/* Goal */}
                <SelectField
                  label="Goal"
                  id="goal"
                  value={form.goal}
                  options={goalOptions as { value: string; label: string }[]}
                  onChange={(v) => updateField("goal", v)}
                  placeholder="Select your primary goal..."
                />

                {/* Product Category */}
                <SelectField
                  label="Product Category"
                  id="productCategory"
                  value={form.productCategory}
                  options={productCategoryOptions as { value: string; label: string }[]}
                  onChange={(v) => updateField("productCategory", v)}
                  placeholder="Select product category..."
                />

                {/* Preferred Content Style */}
                <SelectField
                  label="Preferred Content Style"
                  id="preferredContentStyle"
                  value={form.preferredContentStyle}
                  options={contentStyleOptions as { value: string; label: string }[]}
                  onChange={(v) => updateField("preferredContentStyle", v)}
                  placeholder="Select content style..."
                />

                {/* Posting Frequency */}
                <SelectField
                  label="Posting Frequency"
                  id="postingFrequency"
                  value={form.postingFrequency}
                  options={postingFrequencyOptions as { value: string; label: string }[]}
                  onChange={(v) => updateField("postingFrequency", v)}
                  placeholder="Select frequency..."
                />

                {/* Comfortable Showing Face? */}
                <fieldset>
                  <legend className="block text-sm font-medium text-surface-700 mb-2">
                    Comfortable Showing Face?
                  </legend>
                  <div className="flex items-center gap-6">
                    {[
                      { raw: "true", label: "Yes" },
                      { raw: "false", label: "No" },
                      { raw: FACE_SOMETIMES, label: "Sometimes" },
                    ].map((opt) => (
                      <label
                        key={opt.raw}
                        className="flex items-center gap-2 cursor-pointer group"
                      >
                        <span className="relative">
                          <input
                            type="radio"
                            name="faceComfort"
                            value={opt.raw}
                            checked={faceComfort === opt.raw}
                            onChange={(e) => handleFaceChange(e.target.value)}
                            className="sr-only"
                          />
                          <span
                            className={`block w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                              faceComfort === opt.raw
                                ? "border-brand-600"
                                : "border-surface-300 group-hover:border-surface-400"
                            }`}
                          >
                            {faceComfort === opt.raw && (
                              <span className="w-2.5 h-2.5 rounded-full bg-brand-600" />
                            )}
                          </span>
                        </span>
                        <span
                          className={`text-sm transition-colors ${
                            faceComfort === opt.raw
                              ? "text-surface-900 font-medium"
                              : "text-surface-600"
                          }`}
                        >
                          {opt.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                {/* Language Preference */}
                <SelectField
                  label="Language Preference"
                  id="language"
                  value={form.language}
                  options={languageOptions as { value: string; label: string }[]}
                  onChange={(v) => updateField("language", v)}
                  placeholder="Select language preference..."
                />

                {/* Generate Button */}
                <button type="submit" className="btn-accent w-full text-base py-3">
                  <Sparkles className="w-5 h-5" />
                  Generate Strategy
                </button>
              </form>

              {/* Tip Banner */}
              <div className="mt-6 flex items-start gap-3 p-4 rounded-xl bg-brand-50 border border-brand-100">
                <Lightbulb className="w-5 h-5 text-brand-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-brand-800">
                  This is a mock recommendation engine. Content strategy adapts
                  based on your niche, goal, and audience profile.
                </p>
              </div>
            </div>

            {/* ─── RESULTS (Right Column) ─── */}
            <div className="lg:sticky lg:top-24">
              {results ? (
                <div className="space-y-6 animate-fade-in">
                  {/* Section heading */}
                  <div className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-brand-600" />
                    <h2 className="heading-3">Your Content Strategy</h2>
                  </div>

                  {/* Recommended Direction */}
                  <div className="card p-5 border-l-4 border-brand-600 bg-brand-50/50">
                    <h3 className="heading-4 text-brand-900">Recommended Direction</h3>
                    <p className="body mt-2 text-brand-800">
                      {results.recommendedDirection}
                    </p>
                  </div>

                  {/* Recommended Product Angle */}
                  <div className="card p-5">
                    <h3 className="heading-4">Recommended Product Angle</h3>
                    <p className="body mt-2">{results.recommendedProductAngle}</p>
                  </div>

                  {/* Suggested Hook */}
                  <div className="card p-5 bg-surface-50 border-surface-200 relative group">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Megaphone className="w-4 h-4 text-brand-500 mb-2" />
                        <h3 className="heading-4">Suggested Hook</h3>
                      </div>
                      <button
                        onClick={handleCopyHook}
                        className="btn-ghost p-2 rounded-lg flex-shrink-0"
                        aria-label="Copy hook"
                      >
                        {copiedHook ? (
                          <Check className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                    <blockquote className="mt-3 pl-4 border-l-2 border-brand-300 text-surface-700 italic leading-relaxed">
                      &ldquo;{results.suggestedHook}&rdquo;
                    </blockquote>
                  </div>

                  {/* Suggested Content Structure */}
                  <div className="card p-5">
                    <h3 className="heading-4">Suggested Content Structure</h3>
                    <ol className="mt-3 space-y-2">
                      {results.suggestedStructure.map((step, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-sm text-surface-700 leading-relaxed"
                        >
                          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-semibold mt-0.5">
                            {i + 1}
                          </span>
                          <span className="pt-0.5">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Suggested CTA */}
                  <div className="card p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <Send className="w-4 h-4 text-brand-500" />
                      <h3 className="heading-4">Suggested CTA</h3>
                    </div>
                    <p className="body">{results.suggestedCTA}</p>
                  </div>

                  {/* Suggested Posting Strategy */}
                  <div className="card p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="w-4 h-4 text-brand-500" />
                      <h3 className="heading-4">Suggested Posting Strategy</h3>
                    </div>
                    <p className="body">{results.suggestedPostingStrategy}</p>
                  </div>

                  {/* Weekly Content Mix */}
                  <div className="card p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <ListChecks className="w-4 h-4 text-brand-500" />
                      <h3 className="heading-4">Weekly Content Mix</h3>
                    </div>
                    <div className="space-y-3">
                      {results.weeklyContentMix.map((item, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-3 p-3 rounded-xl bg-surface-50 border border-surface-200"
                        >
                          <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-bold">
                            {i + 1}
                          </span>
                          <p className="text-sm text-surface-700 pt-0.5">{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Do Not Do */}
                  <div className="card p-5 border-rose-200 bg-rose-50/50">
                    <div className="flex items-center gap-2 mb-3">
                      <AlertTriangle className="w-4 h-4 text-rose-500" />
                      <h3 className="heading-4 text-rose-800">Do Not Do</h3>
                    </div>
                    <ul className="space-y-2.5">
                      {results.doNotDo.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm text-rose-700 leading-relaxed"
                        >
                          <AlertTriangle className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Persona Match */}
                  <div className="card p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <UserCheck className="w-4 h-4 text-brand-500" />
                      <h3 className="heading-4">Persona Match</h3>
                    </div>
                    <p className="body">{results.personaMatch}</p>
                  </div>

                  {/* Copy Strategy Button */}
                  <button
                    onClick={handleCopyStrategy}
                    className="btn-secondary w-full"
                  >
                    {copiedStrategy ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-600" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Copy Strategy
                      </>
                    )}
                  </button>
                </div>
              ) : (
                /* ─── Empty State ─── */
                <div className="card p-12 flex flex-col items-center justify-center text-center min-h-[400px]">
                  <div className="w-16 h-16 rounded-2xl bg-brand-50 flex items-center justify-center mb-4">
                    <Wand2 className="w-8 h-8 text-brand-400" />
                  </div>
                  <h3 className="heading-3 text-surface-500">Your Strategy Awaits</h3>
                  <p className="body-sm mt-2 max-w-xs">
                    Fill in the form and click Generate to see your personalized
                    content strategy for Singapore TikTok.
                  </p>
                  <div className="mt-6 flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-100">
                    <Sparkles className="w-4 h-4 text-surface-400" />
                    <span className="text-xs text-surface-500">
                      Tailored to your niche, audience &amp; goals
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
