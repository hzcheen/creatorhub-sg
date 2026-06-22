// ─── Enums / Union Types ───

export type ProductCategory =
  | "beauty"
  | "skincare"
  | "haircare"
  | "fashion"
  | "food"
  | "home"
  | "wellness"
  | "gadgets"
  | "baby-family"
  | "travel";

export type AudienceType =
  | "gen-z"
  | "millennials"
  | "working-adults"
  | "students"
  | "young-parents"
  | "beauty-enthusiasts"
  | "fitness-active"
  | "homebody"
  | "budget-conscious";

export type CreatorNiche =
  | "beauty"
  | "skincare"
  | "haircare"
  | "fashion"
  | "food"
  | "home"
  | "wellness"
  | "gadgets"
  | "baby-family"
  | "travel"
  | "lifestyle"
  | "general";

export type ContentGoal = "growth" | "conversion" | "brand-collab" | "ugc";

export type ContentType =
  | "product-review"
  | "first-impression"
  | "comparison"
  | "routine"
  | "problem-solution"
  | "demo"
  | "pov"
  | "day-in-the-life"
  | "listicle"
  | "grwm";

export type ContentFormat =
  | "product-review"
  | "first-impression"
  | "comparison"
  | "routine"
  | "problem-solution"
  | "demo"
  | "pov"
  | "day-in-the-life"
  | "listicle"
  | "grwm"
  | "tutorial"
  | "unboxing"
  | "storytime"
  | "behind-the-scenes";

export type CreatorLevel = "new-creator" | "micro-kol" | "mid-tier-creator";

export type FunnelStage = "awareness" | "consideration" | "conversion";

export type PriceBand = "$" | "$$" | "$$$";

export type TrendStatus = "rising" | "hot" | "evergreen" | "seasonal" | "early";

export type FollowerSize =
  | "under-1k"
  | "1k-5k"
  | "5k-20k"
  | "20k-50k"
  | "50k-100k"
  | "100k-plus";

export type PostingFrequency =
  | "1-3x-week"
  | "daily"
  | "2-3x-day"
  | "occasional";

export type Language =
  | "english"
  | "mixed-en-cn"
  | "singlish-friendly";

// ─── Product Types ───

export interface Shot {
  label: string;        // e.g. "关卡1：大量淋水"
  description: string;   // e.g. "全程音乐不断，水花溅到Speaker"
  isWarning?: boolean;   // highlight as important note
}

export interface RefVideo {
  creator: string;       // e.g. "@smarthomesounds"
  title: string;         // e.g. "Marshall Willen vs Bose"
  platform: string;      // e.g. "TikTok", "YouTube"
  learnNote: string;     // e.g. "学：多品牌横向对比结构"
  url?: string;          // optional direct link
}

export interface ContentAngle {
  label: string;
  description: string;
  hookExample: string;
  hookVariants?: string[];       // A/B/C hook alternatives
  shots?: Shot[];                 // suggested camera shots
  refVideos?: RefVideo[];         // reference video links
  hashtags?: string[];            // platform hashtags
  tips?: string[];                // production tips
  warnings?: string[];            // ⚠ watch-outs
}

export interface ScriptStructure {
  format: string;
  duration: string;
  flow: string[];
  notes: string;
}

export interface CTASuggestion {
  type: "engagement" | "follow" | "click-link" | "comment" | "share" | "save";
  text: string;
  context: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: ProductCategory;
  audience: AudienceType[];
  contentPotential: number;
  conversionPotential: number;
  brandCollabSuitability: number;
  beginnerFriendly: number;
  recommendedCreatorNiche: CreatorNiche[];
  recommendedContentFormat: ContentFormat[];
  sgRelevance: number;
  priceBand: PriceBand;
  trendStatus: TrendStatus;
  whyPromising: string;
  recommendedPersona: string;
  consumerPainPoints: string[];
  whyAudienceCare: string;
  contentAngles: ContentAngle[];
  hookLines: string[];
  titleDirections: string[];
  scriptStructures: ScriptStructure[];
  ctaSuggestions: CTASuggestion[];
  bestFormatRecs: string[];
  growthVsConversion: string;
  brandCollabAngle: string;
  whatToAvoid: string[];
  complianceNotes: string;
  globalHashtags?: string[];       // product-level hashtags
  trilingualName?: {               // for SG trilingual support
    en: string;
    zh?: string;
    ms?: string;
  };
}

// ─── Handbook Types ───

export interface HandbookArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  contentGoal: ContentGoal;
  contentType: ContentType;
  niche: CreatorNiche;
  creatorLevel: CreatorLevel;
  funnelStage: FunnelStage;
  readTime: number;
  sections: HandbookSection[];
}

export interface HandbookSection {
  heading: string;
  body: string;
  tips?: string[];
}

// ─── Case Study Types ───

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  niche: CreatorNiche;
  creatorType: string;
  goal: string;
  whyItWorked: string;
  hookBreakdown: string;
  scriptStructure: string;
  audienceTrigger: string;
  conversionTrigger: string;
  whatCanReplicate: string[];
  whatNotToCopy: string[];
  sgRelevanceNote: string;
}

// ─── Template Types ───

export interface Template {
  id: string;
  slug: string;
  name: string;
  category: TemplateCategory;
  bestUseCase: string;
  suitableNiche: CreatorNiche[];
  suitableGoals: ContentGoal[];
  scriptFramework: string[];
  hookExamples: string[];
  ctaExamples: string[];
  sgAudienceNotes: string;
  difficulty: "beginner" | "intermediate" | "advanced";
}

export type TemplateCategory =
  | "hook"
  | "product-review"
  | "first-impression"
  | "problem-solution"
  | "comparison"
  | "brand-collab"
  | "soft-sell-cta"
  | "affiliate"
  | "ugc-ad"
  | "grwm";

// ─── Creator Persona Types ───

export interface CreatorPersona {
  id: string;
  name: string;
  niche: CreatorNiche;
  followerRange: string;
  audienceType: string;
  bestProductCategories: ProductCategory[];
  contentStyle: string;
  strengths: string[];
  challenges: string[];
  recommendedFormats: ContentFormat[];
}

// ─── Recommendation Generator Types ───

export interface GeneratorInput {
  creatorNiche: CreatorNiche | "";
  followerSize: FollowerSize | "";
  audienceType: AudienceType | "";
  goal: ContentGoal | "";
  productCategory: ProductCategory | "";
  preferredContentStyle: ContentFormat | "";
  postingFrequency: PostingFrequency | "";
  comfortableShowingFace: boolean | null;
  language: Language | "";
}

export interface GeneratorOutput {
  recommendedDirection: string;
  recommendedProductAngle: string;
  suggestedHook: string;
  suggestedStructure: string[];
  suggestedCTA: string;
  suggestedPostingStrategy: string;
  weeklyContentMix: string[];
  doNotDo: string[];
  personaMatch: string;
}

// ─── Filter Types ───

export interface ProductFilters {
  niche: CreatorNiche | "";
  audience: AudienceType | "";
  goal: ContentGoal | "";
  category: ProductCategory | "";
  beginnerFriendly: number | "";
  priceBand: PriceBand | "";
  contentPotential: number | "";
  conversionPotential: number | "";
  brandCollabSuitability: number | "";
  sgRelevance: number | "";
  trendStatus: TrendStatus | "";
}

export interface HandbookFilters {
  contentGoal: ContentGoal | "";
  contentType: ContentType | "";
  niche: CreatorNiche | "";
  creatorLevel: CreatorLevel | "";
  funnelStage: FunnelStage | "";
}

export interface TemplateFilters {
  category: TemplateCategory | "";
  niche: CreatorNiche | "";
  goal: ContentGoal | "";
  difficulty: "" | "beginner" | "intermediate" | "advanced";
}

// ─── Navigation ───

export interface NavItem {
  label: string;
  href: string;
  icon?: string;
}
