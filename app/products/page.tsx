"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/lib/LanguageContext";
import {
  Sparkles,
  TrendingUp,
  ArrowUpDown,
  ChevronDown,
  X,
  PackageOpen,
  Filter,
} from "lucide-react";
import { products } from "@/data/products";
import type { Product, ProductCategory, AudienceType, TrendStatus, PriceBand } from "@/types";
import {
  scoreToLabel,
  formatTrendStatus,
  trendStatusColor,
  formatPriceBand,
} from "@/lib/utils";
import ScoreBar from "@/components/ui/ScoreBar";
import Badge from "@/components/ui/Badge";
import SearchInput from "@/components/ui/SearchInput";

// ─── Sort Options ───
type SortKey = "contentPotential" | "sgRelevance" | "beginnerFriendly";

const sortOptions: { key: SortKey; label: string }[] = [
  { key: "contentPotential", label: "Content Potential" },
  { key: "sgRelevance", label: "SG Relevance" },
  { key: "beginnerFriendly", label: "Beginner Friendly" },
];

// ─── Score range options for select dropdowns ───
const scoreOptions = [
  { value: "", label: "Any" },
  { value: "9", label: "9+" },
  { value: "8", label: "8+" },
  { value: "7", label: "7+" },
  { value: "6", label: "6+" },
  { value: "5", label: "5+" },
  { value: "4", label: "4+" },
];

// ─── Display name maps ───
const categoryLabels: Record<ProductCategory, string> = {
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
};

const audienceLabels: Record<AudienceType, string> = {
  "gen-z": "Gen Z",
  millennials: "Millennials",
  "working-adults": "Working Adults",
  students: "Students",
  "young-parents": "Young Parents",
  "beauty-enthusiasts": "Beauty Enthusiasts",
  "fitness-active": "Fitness & Active",
  homebody: "Homebody",
  "budget-conscious": "Budget Conscious",
};

// ─── Helper: extract unique filter values from products ───
function uniqueCategories(products: Product[]): ProductCategory[] {
  const seen = new Set<ProductCategory>();
  products.forEach((p) => seen.add(p.category));
  return Array.from(seen).sort();
}

function uniqueAudiences(products: Product[]): AudienceType[] {
  const seen = new Set<AudienceType>();
  products.forEach((p) => p.audience.forEach((a) => seen.add(a)));
  return Array.from(seen).sort();
}

function uniqueTrendStatuses(products: Product[]): TrendStatus[] {
  const seen = new Set<TrendStatus>();
  products.forEach((p) => seen.add(p.trendStatus));
  const order: TrendStatus[] = ["hot", "rising", "early", "evergreen", "seasonal"];
  return order.filter((s) => seen.has(s));
}

function uniquePriceBands(products: Product[]): PriceBand[] {
  const seen = new Set<PriceBand>();
  products.forEach((p) => seen.add(p.priceBand));
  const order: PriceBand[] = ["$", "$$", "$$$"];
  return order.filter((b) => seen.has(b));
}

// ─── Filter Select Dropdown ───
function FilterSelect({
  label,
  value,
  onChange,
  options,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  placeholder: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="caption">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="select text-sm"
      >
        <option value="">{placeholder}</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

// ─── Page ───
export default function ProductsPage() {
  const router = useRouter();
  const { tb, t } = useLanguage();

  // ── Filter State ──
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<ProductCategory | "">("");
  const [audience, setAudience] = useState<AudienceType | "">("");
  const [trendStatus, setTrendStatus] = useState<TrendStatus | "">("");
  const [priceBand, setPriceBand] = useState<PriceBand | "">("");
  const [minContentPotential, setMinContentPotential] = useState<number | "">("");
  const [minBeginnerFriendly, setMinBeginnerFriendly] = useState<number | "">("");
  const [minSgRelevance, setMinSgRelevance] = useState<number | "">("");
  const [sortBy, setSortBy] = useState<SortKey>("contentPotential");
  const [showFilters, setShowFilters] = useState(false);

  // ── Derived filter value lists (memoized) ──
  const categoryOptions = useMemo(
    () =>
      uniqueCategories(products).map((c) => ({
        value: c,
        label: categoryLabels[c] || c,
      })),
    [],
  );

  const audienceOptions = useMemo(
    () =>
      uniqueAudiences(products).map((a) => ({
        value: a,
        label: audienceLabels[a] || a,
      })),
    [],
  );

  const trendOptions = useMemo(
    () =>
      uniqueTrendStatuses(products).map((s) => ({
        value: s,
        label: formatTrendStatus(s),
      })),
    [],
  );

  const priceBandOptions = useMemo(
    () =>
      uniquePriceBands(products).map((b) => ({
        value: b,
        label: formatPriceBand(b),
      })),
    [],
  );

  // ── Count active filters ──
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (category) count++;
    if (audience) count++;
    if (trendStatus) count++;
    if (priceBand) count++;
    if (minContentPotential !== "") count++;
    if (minBeginnerFriendly !== "") count++;
    if (minSgRelevance !== "") count++;
    return count;
  }, [
    category,
    audience,
    trendStatus,
    priceBand,
    minContentPotential,
    minBeginnerFriendly,
    minSgRelevance,
  ]);

  // ── Filter & Sort Logic ──
  const filteredAndSorted = useMemo(() => {
    let filtered = [...products];

    // Search by name
    if (search.trim()) {
      const q = search.toLowerCase().trim();
      filtered = filtered.filter((p) => p.name.toLowerCase().includes(q));
    }

    // Category filter
    if (category) {
      filtered = filtered.filter((p) => p.category === category);
    }

    // Audience filter (product.audience is an array)
    if (audience) {
      filtered = filtered.filter((p) => p.audience.includes(audience));
    }

    // Trend status filter
    if (trendStatus) {
      filtered = filtered.filter((p) => p.trendStatus === trendStatus);
    }

    // Price band filter
    if (priceBand) {
      filtered = filtered.filter((p) => p.priceBand === priceBand);
    }

    // Numeric score filters (min threshold)
    if (minContentPotential !== "") {
      filtered = filtered.filter(
        (p) => p.contentPotential >= Number(minContentPotential),
      );
    }
    if (minBeginnerFriendly !== "") {
      filtered = filtered.filter(
        (p) => p.beginnerFriendly >= Number(minBeginnerFriendly),
      );
    }
    if (minSgRelevance !== "") {
      filtered = filtered.filter((p) => p.sgRelevance >= Number(minSgRelevance));
    }

    // Sort descending by selected key
    filtered.sort((a, b) => b[sortBy] - a[sortBy]);

    return filtered;
  }, [
    search,
    category,
    audience,
    trendStatus,
    priceBand,
    minContentPotential,
    minBeginnerFriendly,
    minSgRelevance,
    sortBy,
  ]);

  // ── Clear all filters ──
  function clearAllFilters() {
    setSearch("");
    setCategory("");
    setAudience("");
    setTrendStatus("");
    setPriceBand("");
    setMinContentPotential("");
    setMinBeginnerFriendly("");
    setMinSgRelevance("");
  }

  return (
    <>
      {/* ─── Page Header ─── */}
      <section className="page-header">
        <div className="container-site">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-amber-600" />
              </div>
              <span className="caption text-amber-600">
                {t("Product Intelligence", "产品情报库")}
              </span>
            </div>
            <h1 className="heading-1">
              {t("Product Inspiration Library", "产品灵感库")}
            </h1>
            <p className="body-lg mt-4 max-w-2xl">
              {t(
                "Discover TikTok-worthy Anker products curated for Singapore creators. Each product is scored on content potential, SG relevance, and beginner-friendliness to help you find your next viral hit.",
                "探索为新加坡创作者精选的 Anker TikTok 产品。每款产品都按照内容潜力、新加坡相关度和上手难度评分，助你找到下一条爆款。"
              )}
            </p>
          </div>
        </div>
      </section>

      {/* ─── Filter Bar (sticky below header) ─── */}
      <section className="border-b border-surface-200 bg-white sticky top-16 z-40">
        <div className="container-site py-4">
          <div className="flex flex-col gap-4">
            {/* Top row: Search + Sort + Filter toggle */}
            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
              <div className="flex-1 max-w-md">
                <SearchInput
                  value={search}
                  onChange={setSearch}
                  placeholder="Search products by name..."
                />
              </div>

              {/* Sort dropdown */}
              <div className="flex items-center gap-2">
                <ArrowUpDown className="w-4 h-4 text-surface-400 shrink-0" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortKey)}
                  className="select text-sm py-2"
                >
                  {sortOptions.map((opt) => (
                    <option key={opt.key} value={opt.key}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Filter toggle button */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="btn-secondary text-sm gap-2"
              >
                <Filter className="w-4 h-4" />
                Filters
                {activeFilterCount > 0 && (
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-surface-900 text-white text-xs font-bold">
                    {activeFilterCount}
                  </span>
                )}
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    showFilters ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Clear all */}
              {activeFilterCount > 0 && (
                <button
                  onClick={clearAllFilters}
                  className="btn-ghost text-sm text-surface-500 hover:text-surface-700 gap-1"
                >
                  <X className="w-3.5 h-3.5" />
                  Clear
                </button>
              )}
            </div>

            {/* Filter dropdowns (collapsible) */}
            {showFilters && (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3 pt-2 border-t border-surface-100 animate-slide-up">
                <FilterSelect
                  label="Category"
                  value={category}
                  onChange={(v) => setCategory(v as ProductCategory | "")}
                  options={categoryOptions}
                  placeholder="All Categories"
                />
                <FilterSelect
                  label="Audience"
                  value={audience}
                  onChange={(v) => setAudience(v as AudienceType | "")}
                  options={audienceOptions}
                  placeholder="All Audiences"
                />
                <FilterSelect
                  label="Trend Status"
                  value={trendStatus}
                  onChange={(v) => setTrendStatus(v as TrendStatus | "")}
                  options={trendOptions}
                  placeholder="All Statuses"
                />
                <FilterSelect
                  label="Price Band"
                  value={priceBand}
                  onChange={(v) => setPriceBand(v as PriceBand | "")}
                  options={priceBandOptions}
                  placeholder="All Prices"
                />
                <FilterSelect
                  label="Content Potential"
                  value={String(minContentPotential)}
                  onChange={(v) =>
                    setMinContentPotential(v === "" ? "" : Number(v))
                  }
                  options={scoreOptions}
                  placeholder="Any"
                />
                <FilterSelect
                  label="Beginner Friendly"
                  value={String(minBeginnerFriendly)}
                  onChange={(v) =>
                    setMinBeginnerFriendly(v === "" ? "" : Number(v))
                  }
                  options={scoreOptions}
                  placeholder="Any"
                />
                <FilterSelect
                  label="SG Relevance"
                  value={String(minSgRelevance)}
                  onChange={(v) =>
                    setMinSgRelevance(v === "" ? "" : Number(v))
                  }
                  options={scoreOptions}
                  placeholder="Any"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ─── Results Summary ─── */}
      <section className="bg-surface-50 border-b border-surface-200">
        <div className="container-site py-3">
          <p className="body-sm">
            <span className="font-semibold text-surface-700">
              {filteredAndSorted.length}
            </span>{" "}
            product{filteredAndSorted.length !== 1 ? "s" : ""} found
            {activeFilterCount > 0 && (
              <>
                {" "}
                <span className="text-surface-400">matching your filters</span>
              </>
            )}
          </p>
        </div>
      </section>

      {/* ─── Product Grid / Empty State ─── */}
      <section className="section">
        <div className="container-site">
          {filteredAndSorted.length === 0 ? (
            /* ── Empty State ── */
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-20 h-20 rounded-2xl bg-surface-100 flex items-center justify-center mb-6">
                <PackageOpen className="w-10 h-10 text-surface-300" />
              </div>
              <h3 className="heading-3 mb-2">No products found</h3>
              <p className="body max-w-md mb-6">
                No products match your current filters and search criteria. Try
                adjusting or clearing your filters to discover more products.
              </p>
              <button onClick={clearAllFilters} className="btn-primary">
                Clear All Filters
              </button>
            </div>
          ) : (
            /* ── Product Grid ── */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAndSorted.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onClick={() => router.push(`/products/${product.slug}`)}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

// ─── Product Card Component ───
function ProductCard({
  product,
  onClick,
}: {
  product: Product;
  onClick: () => void;
}) {
  const { tb } = useLanguage();
  const trendColor = trendStatusColor(product.trendStatus);

  return (
    <article
      onClick={onClick}
      className="card-interactive group flex flex-col overflow-hidden"
    >
      {/* Card Header */}
      <div className="p-6 pb-4">
        {/* Top row: Category + Trend badges */}
        <div className="flex items-center justify-between mb-3">
          <Badge variant="accent" size="sm">
            {categoryLabels[product.category] || product.category}
          </Badge>
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${trendColor}`}
          >
            <TrendingUp className="w-3 h-3 mr-1" />
            {formatTrendStatus(product.trendStatus)}
          </span>
        </div>

        {/* Product name */}
        <h3 className="heading-4 group-hover:text-brand-600 transition-colors line-clamp-2">
          <span>{tb(product.name)}</span>
          <span className="inline-block ml-2 opacity-0 group-hover:opacity-100 transition-opacity text-brand-500 text-sm">
            &rarr;
          </span>
        </h3>

        {/* Price band */}
        <p className="body-sm mt-1 mb-4">{formatPriceBand(product.priceBand)}</p>

        {/* Divider */}
        <div className="divider mb-4" />

        {/* Score bars */}
        <div className="space-y-3">
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="caption">Content Potential</span>
              <span className="text-xs font-medium text-surface-500">
                {scoreToLabel(product.contentPotential)}
              </span>
            </div>
            <ScoreBar score={product.contentPotential} />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="caption">Conversion Potential</span>
              <span className="text-xs font-medium text-surface-500">
                {scoreToLabel(product.conversionPotential)}
              </span>
            </div>
            <ScoreBar score={product.conversionPotential} />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="caption">SG Relevance</span>
              <span className="text-xs font-medium text-surface-500">
                {scoreToLabel(product.sgRelevance)}
              </span>
            </div>
            <ScoreBar score={product.sgRelevance} />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="caption">Beginner Friendly</span>
              <span className="text-xs font-medium text-surface-500">
                {scoreToLabel(product.beginnerFriendly)}
              </span>
            </div>
            <ScoreBar score={product.beginnerFriendly} />
          </div>
        </div>
      </div>

      {/* Card Footer: Recommended Niches */}
      <div className="px-6 pb-5 mt-auto pt-2">
        <p className="caption mb-2">Recommended Niches</p>
        <div className="flex flex-wrap gap-1.5">
          {product.recommendedCreatorNiche.map((niche) => (
            <span key={niche} className="chip">
              {niche
                .split("-")
                .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                .join(" ")}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
