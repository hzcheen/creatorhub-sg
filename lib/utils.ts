export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function formatReadTime(minutes: number): string {
  return `${minutes} min read`;
}

export function scoreToLabel(score: number): string {
  if (score >= 8) return "Excellent";
  if (score >= 6) return "Good";
  if (score >= 4) return "Fair";
  return "Low";
}

export function scoreToColor(score: number): string {
  if (score >= 8) return "bg-emerald-100 text-emerald-700";
  if (score >= 6) return "bg-sky-100 text-sky-700";
  if (score >= 4) return "bg-amber-100 text-amber-700";
  return "bg-rose-100 text-rose-700";
}

export function formatPriceBand(band: string): string {
  const map: Record<string, string> = {
    $: "Budget (<S$20)",
    $$: "Mid (S$20-S$80)",
    $$$: "Premium (>S$80)",
  };
  return map[band] || band;
}

export function formatTrendStatus(status: string): string {
  const map: Record<string, string> = {
    rising: "Rising",
    hot: "Hot",
    evergreen: "Evergreen",
    seasonal: "Seasonal",
    early: "Early Signal",
  };
  return map[status] || status;
}

export function trendStatusColor(status: string): string {
  const map: Record<string, string> = {
    rising: "bg-emerald-100 text-emerald-700",
    hot: "bg-rose-100 text-rose-700",
    evergreen: "bg-sky-100 text-sky-700",
    seasonal: "bg-amber-100 text-amber-700",
    early: "bg-violet-100 text-violet-700",
  };
  return map[status] || "bg-surface-100 text-surface-600";
}

export function contentGoalLabel(goal: string): string {
  const map: Record<string, string> = {
    growth: "Growth",
    conversion: "Conversion",
    "brand-collab": "Brand Collab",
    ugc: "UGC",
  };
  return map[goal] || goal;
}

export function contentGoalColor(goal: string): string {
  const map: Record<string, string> = {
    growth: "bg-violet-100 text-violet-700",
    conversion: "bg-emerald-100 text-emerald-700",
    "brand-collab": "bg-amber-100 text-amber-700",
    ugc: "bg-sky-100 text-sky-700",
  };
  return map[goal] || "bg-surface-100 text-surface-600";
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

// ─── Recommendation Engine (Mock Logic) ───

import type { GeneratorInput, GeneratorOutput } from "@/types";

const recommendations: Record<string, Partial<GeneratorOutput>> = {
  "beauty-growth": {
    recommendedDirection:
      "Use before/after transformation content to drive curiosity and engagement. Singapore audiences respond well to 'honest review' framing with real results shown.",
    recommendedProductAngle:
      "Frame products around local pain points — humid-proof makeup, long-wear formulas, office-to-dinner versatility.",
    suggestedHook:
      '"I tested this [product] for 7 days in Singapore humidity — here\'s what actually happened."',
    suggestedStructure: [
      "Hook: Bold claim or before/after tease",
      "Problem: The SG-specific pain point",
      "Discovery: How you found the product",
      "Test: Real usage over multiple days",
      "Results: Honest verdict with proof",
      "CTA: Save or try angle",
    ],
    suggestedCTA:
      '"Save this for your next Shopee haul" or "Comment which one you want me to test next"',
    suggestedPostingStrategy:
      "Post 3-4x per week. Mix 2 growth hooks with 1 conversion post. Use trending audio + local hashtags.",
    weeklyContentMix: [
      "Mon: Before/after transformation (growth hook)",
      "Wed: Product comparison or review (conversion)",
      "Fri: Routine featuring product (engagement)",
      "Sat: Behind-the-scenes or storytime (community)",
    ],
    doNotDo: [
      "Don't over-edit — SG audiences trust raw, genuine content more",
      "Don't claim results without showing time frame",
      "Don't ignore humidity/weather context — it's a key local concern",
      "Don't use hard-sell language — frame as recommendation, not advertisement",
    ],
    personaMatch: "Best suited for a beauty micro KOL who is comfortable showing face and using mixed English/Singlish for relatability.",
  },
  "skincare-conversion": {
    recommendedDirection:
      "Use 'problem-solution' format with visible results. SG audience trusts real before/after more than polished brand content.",
    recommendedProductAngle:
      "Focus on tropical climate skincare concerns — oil control, sun protection, sweat-proof skincare, mask-friendly routines.",
    suggestedHook:
      '"My skin after 2 weeks using this [product] in SG weather — not sponsored, just honest."',
    suggestedStructure: [
      "Hook: Skin concern reveal",
      "Problem: Why SG climate makes it worse",
      "Solution: Product introduction (not ad-style)",
      "Routine: How to incorporate into daily routine",
      "Results: Week-by-week progress",
      "CTA: Link or save for later",
    ],
    suggestedCTA:
      '"Link in bio if you want to try" or "Save this routine for your next skincare restock"',
    suggestedPostingStrategy:
      "Post 5x per week. Heavy on routine and review content. Use #sgtiktok #skincareroutine consistently.",
    weeklyContentMix: [
      "Mon: Skin concern / problem reveal",
      "Tue: Routine video featuring product",
      "Wed: Product review or first impression",
      "Thu: Skincare tips (growth hook)",
      "Fri: Before/after results update",
    ],
    doNotDo: [
      "Never claim medical benefits — say 'helped my skin feel/look' not 'cured'",
      "Don't use filters on before/after — kills credibility instantly",
      "Avoid long ingredient lectures — keep it simple and visual",
    ],
    personaMatch: "Works well for skincare micro KOL or beauty creator building conversion trust with audience.",
  },
  "food-growth": {
    recommendedDirection:
      "Use 'hidden gem' or 'worth it or not' framing. SG foodies love discovery content and honest reviews.",
    recommendedProductAngle:
      "Cafe culture, convenient food products, kitchen gadgets for small-space cooking, budget-friendly food hauls.",
    suggestedHook:
      '"Is this [product/place] actually worth the hype? I tried it so you don\'t have to."',
    suggestedStructure: [
      "Hook: The hype claim or controversy",
      "Context: Why people are talking about it",
      "Experience: Real try-on-camera",
      "Verdict: Worth it or not + why",
      "CTA: Ask audience opinion",
    ],
    suggestedCTA:
      '"Rate this 1-10 in the comments" or "Tag a friend who needs to see this"',
    suggestedPostingStrategy:
      "Post 3-5x per week. Time posts around lunch (11-1pm) and dinner (5-7pm). Use location tags.",
    weeklyContentMix: [
      "Mon: New cafe review",
      "Wed: Food product test at home",
      "Fri: Worth-it-or-not series",
      "Sun: Weekend food find / market haul",
    ],
    doNotDo: [
      "Don't only post positive reviews — being critical builds trust",
      "Don't skip the price mention — SG audiences care about value",
      "Don't forget location/halal/vegan tags when relevant",
    ],
    personaMatch: "Perfect for a Singapore food / lifestyle creator who wants to build trust as an honest reviewer.",
  },
  "home-conversion": {
    recommendedDirection:
      "Focus on small-space solutions and practical home upgrades. SG audiences love smart storage, multi-functional items, and before/after home transformations.",
    recommendedProductAngle:
      "Products that solve small-HDB-living problems, humidity-proof home items, or smart-home gadgets that add convenience.",
    suggestedHook:
      '"This one [product] fixed my biggest HDB kitchen problem — and it costs less than S$[X]."',
    suggestedStructure: [
      "Hook: The relatable home pain point",
      "Context: Why standard solutions don't work in SG homes",
      "Product reveal: What it is and why it fits",
      "Demo: Real usage in local home context",
      "Results: Before/after comparison",
      "CTA: Save or check link",
    ],
    suggestedCTA:
      '"Link in bio" or "Save this for your next home upgrade"',
    suggestedPostingStrategy:
      "Post 2-3x per week. Home content has longer shelf life — focus on evergreen value over trending audio.",
    weeklyContentMix: [
      "Tue: Home organization / storage solution",
      "Thu: Product demo or unboxing",
      "Sat: Room transformation or before/after",
    ],
    doNotDo: [
      "Don't show unrealistic large homes — SG audience relates to HDB/condo context",
      "Don't feature products unavailable in Singapore without noting it",
      "Avoid overly stylized home content — practical wins over aesthetic",
    ],
    personaMatch: "Great for a working-adult lifestyle creator or home organization micro KOL in Singapore.",
  },
  "beauty-conversion": {
    recommendedDirection:
      "Build trust through consistent 'shop my stash' and 'worth your money' series. SG beauty buyers are savvy — they compare prices across Shopee, Lazada, and physical stores before purchasing.",
    recommendedProductAngle:
      "Position products around cost-per-wear, multi-use versatility, and local climate performance. Highlight where to buy locally and mention price comparisons.",
    suggestedHook:
      '"I found this [product] for under S$[X] on Shopee — does it actually work in SG weather?"',
    suggestedStructure: [
      "Hook: Price reveal with intrigue",
      "Problem: What you used before and why it failed",
      "Product intro: Where you bought it, how much",
      "Demo: Real application and wear test",
      "Verdict: Would you repurchase? Why/why not",
      "CTA: Direct purchase or save action",
    ],
    suggestedCTA:
      '"Link in bio to shop" or "Save this before your next payday haul"',
    suggestedPostingStrategy:
      "Post 4-5x per week. Heavy on product demo and review. Tie posts to payday cycles (end/start of month) and sale events (9.9, 11.11).",
    weeklyContentMix: [
      "Mon: Shop my stash / recent haul",
      "Tue: Product review with price breakdown",
      "Wed: How-to / tutorial featuring product",
      "Thu: Comparison: this vs that (with prices)",
      "Fri: GRWM featuring affiliate products",
    ],
    doNotDo: [
      "Don't promote without testing — SG audience will call you out in comments",
      "Don't skip the price — SG buyers want to know exact cost and where to buy",
      "Don't use US/UK-only links without SG alternatives",
      "Don't hard-sell every post — mix in value content to maintain trust",
    ],
    personaMatch: "Best for beauty creators ready to monetise through affiliate and want to build a reputation as a trustworthy, price-savvy reviewer.",
  },
  "skincare-growth": {
    recommendedDirection:
      "Use 'skin journey' content and routine breakdowns to attract new followers. SG skincare audience loves transparency — share your actual routine, not just product features.",
    recommendedProductAngle:
      "Anchor on SG climate challenges: maskne, humidity breakouts, sun damage from walking between MRT stations. Position your content as 'real skin, real climate, real results.'",
    suggestedHook:
      '"My skin was a mess until I changed these 3 things — and none of them are expensive."',
    suggestedStructure: [
      "Hook: Relatable skin struggle reveal",
      "Setup: What the SG climate does to skin",
      "Routine walkthrough: Step-by-step with products",
      "Results: Honest progress over time (show dates)",
      "Key takeaway: What actually made the difference",
      "CTA: Engage for community and save for later",
    ],
    suggestedCTA:
      '"Follow for more SG skincare tips" or "Tag your skincare buddy who needs this"',
    suggestedPostingStrategy:
      "Post 3-4x per week. Use routine content as your growth engine. Leverage #sgtiktok #skincaretips #skincareroutine consistently. Post skincare tips during lunch hour for max reach.",
    weeklyContentMix: [
      "Mon: Skin concern storytime / journey update",
      "Tue: Routine video (AM or PM)",
      "Thu: Skincare myth or tip (growth hook)",
      "Sat: Product first impression or mini review",
    ],
    doNotDo: [
      "Don't promise 'glass skin in 3 days' — SG audience is well-educated and skeptical",
      "Don't skip sunscreen talk — it's non-negotiable in SG context",
      "Avoid product-only content — people follow people, not product catalogues",
      "Don't ignore the humidity factor — it's the #1 skincare question in SG",
    ],
    personaMatch: "Ideal for skincare creators at micro-KOL level who show face, use Singlish-friendly tone, and want to build a loyal community around real skin conversations.",
  },
  "fashion-growth": {
    recommendedDirection:
      "Use 'SG outfit formula' and 'shop with me' content to attract followers. Local fashion audience craves practical styling for tropical weather and office dress codes.",
    recommendedProductAngle:
      "Focus on versatile pieces that work for SG lifestyle: office-aircon-to-outside-heat transitions, weekend brunch fits, travel-capsule wardrobes from SG brands.",
    suggestedHook:
      '"I built a 7-day SG work outfit rotation using only [X] pieces — here\'s how."',
    suggestedStructure: [
      "Hook: The outfit challenge or formula claim",
      "Context: Why dressing in SG is uniquely tricky (heat + aircon + humidity)",
      "Pieces reveal: What you picked and why",
      "Styling: Multiple ways to wear each piece",
      "Results: The full rotation on camera",
      "CTA: Follow or save engagement",
    ],
    suggestedCTA:
      '"Follow for more SG outfit formulas" or "Save this for your next work week"',
    suggestedPostingStrategy:
      "Post 3-4x per week. Sunday evening posts perform well (planning for the week ahead). Mix outfit content with shopping tips and trend commentary.",
    weeklyContentMix: [
      "Sun (eve): Weekly outfit rotation or planning",
      "Tue: Shop with me / haul (growth hook)",
      "Thu: Outfit formula / styling tip",
      "Sat: Trend commentary or SG street style",
    ],
    doNotDo: [
      "Don't feature cold-weather-only outfits — SG audience can't relate",
      "Don't skip the price and sizing info — it's what people ask first",
      "Don't only post high-end — mix in affordable SG brands and Taobao finds",
      "Don't ignore modesty preferences — be inclusive of different comfort levels",
    ],
    personaMatch: "Suits fashion-loving creators who enjoy styling and are comfortable showing their outfits on camera with a relatable, girlfriend-energy tone.",
  },
  "wellness-growth": {
    recommendedDirection:
      "Use 'realistic wellness' and 'SG busy person' framing. The local wellness audience is practical — they want routines that fit around MRT commutes, office hours, and hawker centre meals.",
    recommendedProductAngle:
      "Products that simplify wellness for a packed SG schedule: quick supplements, compact home workout gear, sleep aids for shift workers, stress management tools.",
    suggestedHook:
      '"I tried the 5-minute wellness routine that actually fits into a 9-to-6 SG workday — here\'s my honest review."',
    suggestedStructure: [
      "Hook: The relatable time-crunch or energy struggle",
      "Context: Why typical wellness advice doesn't work for SG lifestyle",
      "Product/Routine intro: What you tried",
      "Experience: Real integration into daily SG routine",
      "Results: What changed (energy, mood, sleep, focus)",
      "CTA: Save or follow for more",
    ],
    suggestedCTA:
      '"Save this for your next stressful week" or "Follow for realistic SG wellness tips"',
    suggestedPostingStrategy:
      "Post 3x per week. Sunday evening and Monday morning posts perform well (fresh-start mindset). Focus on evergreen content that stays relevant across seasons.",
    weeklyContentMix: [
      "Mon (am): Morning routine or energy tip",
      "Wed: Product review or wellness tool demo",
      "Fri: Stress relief or wind-down routine",
      "Sun: Weekly reset or planning ritual",
    ],
    doNotDo: [
      "Don't promote extreme diets or unsustainable routines — SG audience values balance",
      "Don't ignore budget — 'wellness' shouldn't feel like a luxury in SG context",
      "Don't make medical claims — frame as personal experience, not health advice",
      "Don't assume everyone has 1 hour for morning routines — be realistic about SG pace",
    ],
    personaMatch: "Ideal for working-adult creators who want to build a wellness community grounded in real SG lifestyle, not aspirational influencer aesthetics.",
  },
  "gadgets-conversion": {
    recommendedDirection:
      "Use 'unboxing and real-world test' format. SG tech buyers research heavily before purchase — your job is to be the trusted filter that helps them decide.",
    recommendedProductAngle:
      "Gadgets that solve SG-specific needs: portable fans, dehumidifiers, WFH desk gear, travel adapters, phone accessories compatible with local telco bands. Always mention Lazada/Shopee availability.",
    suggestedHook:
      '"This S$[X] gadget from Shopee claims to [solve problem] — I tested it for [time] so you know if it\'s worth your money."',
    suggestedStructure: [
      "Hook: The gadget claim or problem it solves",
      "Unboxing: First impressions, build quality",
      "Setup: How easy to start using (SG plug type, app setup)",
      "Real-world test: Actual usage over days",
      "Verdict: Is it worth the money? Who should buy?",
      "CTA: Link to purchase or save for sale",
    ],
    suggestedCTA:
      '"Link in bio" or "Save this for 9.9 / 11.11 sale"',
    suggestedPostingStrategy:
      "Post 3x per week. Time posts around sale events and weekends when people browse for purchases. Key dates: month-end payday, 9.9, 10.10, 11.11, 12.12.",
    weeklyContentMix: [
      "Mon: New gadget first impression or unboxing",
      "Wed: Comparison: two similar gadgets head-to-head",
      "Fri: Best-under-S$[X] roundup or recommendation",
      "Sat: What's in my [bag/desk/EDC] featuring gadgets",
    ],
    doNotDo: [
      "Don't skip the price-to-value assessment — SG buyers are extremely value-conscious",
      "Don't review products unavailable in Singapore without clearly stating it",
      "Don't ignore local warranty and service centre info",
      "Don't overhype — one bad recommendation kills trust faster than ten good ones build it",
    ],
    personaMatch: "Perfect for a tech-savvy creator who enjoys testing products and explaining value in plain, practical terms — 'your techie friend' energy.",
  },
  "food-conversion": {
    recommendedDirection:
      "Use 'recreate at home' and 'haul + review' formats. SG food lovers want to know: where to buy, how much, is it worth it, and can I make it myself.",
    recommendedProductAngle:
      "Kitchen gadgets for small HDB kitchens, convenient food products from FairPrice/Don Don Donki, meal prep tools, or food delivery / subscription boxes available in SG.",
    suggestedHook:
      '"I tried recreating this viral [dish] at home with [product] — total cost was S$[X] and here\'s how it turned out."',
    suggestedStructure: [
      "Hook: The viral dish or product claim",
      "The cost breakdown: Eating out vs. making at home",
      "Product intro: What you're using and where you got it",
      "Process: Real cooking/demo on camera",
      "Taste test: Honest verdict, would you make again?",
      "CTA: Save or shop link",
    ],
    suggestedCTA:
      '"Link in bio for the product" or "Save this for your next grocery run"',
    suggestedPostingStrategy:
      "Post 3-4x per week. Post during meal-time windows (11am-1pm, 5-7pm). Use location tags for grocery hauls. Ride on food trends quickly.",
    weeklyContentMix: [
      "Tue: Grocery haul with cost breakdown",
      "Wed: Recreate-at-home recipe with product",
      "Fri: Worth-it-or-not food product review",
      "Sat: Weekend cooking or meal prep session",
    ],
    doNotDo: [
      "Don't post without price breakdown — SG foodies want exact costs",
      "Don't use ingredients only available overseas without substitutes",
      "Don't ignore halal/vegan/allergen labels when relevant to SG audience",
      "Don't oversell — if a product is average, say so. Honesty builds conversion trust",
    ],
    personaMatch: "Great for home cooks and food enthusiasts who want to turn their cooking content into affiliate revenue with a practical, budget-conscious approach.",
  },
  "home-growth": {
    recommendedDirection:
      "Use 'SG home tour' and 'small-space hack' content. Singaporeans love seeing how others live — unpolished, real home content gets more engagement than magazine-style shoots.",
    recommendedProductAngle:
      "Focus on relatable HDB/condo living: decluttering, rental-friendly upgrades, multi-functional furniture, and affordable decor finds from local shops and online.",
    suggestedHook:
      '"My [room type] was a mess until I did these [X] things — all under S$[X] total."',
    suggestedStructure: [
      "Hook: The messy before or relatable struggle",
      "Context: SG space constraints and why it matters",
      "Solutions: What you changed or bought (with prices)",
      "Process: The transformation on camera",
      "Reveal: Satisfying before/after comparison",
      "CTA: Follow or save for inspiration",
    ],
    suggestedCTA:
      '"Follow for more SG home ideas" or "Save this if you\'re renting too"',
    suggestedPostingStrategy:
      "Post 2-3x per week. Home content has a longer shelf life — focus on evergreen value. Weekend mornings are prime posting time when people are home and dreaming of upgrades.",
    weeklyContentMix: [
      "Wed: Small-space hack or organisation tip",
      "Sat (am): Room transformation or before/after",
      "Sun (am): Home finds haul or shopping guide",
    ],
    doNotDo: [
      "Don't show unrealistic large homes — SG audience lives in HDBs and condos",
      "Don't feature renovation-level changes if your audience is mostly renters",
      "Don't skip the price and where to buy for every item shown",
      "Don't over-style — 'lived-in and improved' beats 'magazine perfect' for growth",
    ],
    personaMatch: "Best for a homebody creator or young adult navigating first-home / rental life in Singapore, with a warm, 'friend showing you around' tone.",
  },
  "travel-growth": {
    recommendedDirection:
      "Use 'SG passport-friendly itinerary' and 'budget breakdown' formats. Singaporeans love travel content but need practical info: total cost, visa requirements, and whether it's worth the leave days.",
    recommendedProductAngle:
      "Travel gear that solves SG traveller pain points: compact luggage for budget airlines, multi-country adapters, portable WiFi, and packing solutions for tropical-to-cold transitions.",
    suggestedHook:
      '"I spent [X] days in [destination] for under S$[X] all-in — here\'s exactly how I did it."',
    suggestedStructure: [
      "Hook: The destination + total cost reveal",
      "Context: Why this destination and when to go",
      "Itinerary: Day-by-day highlights with costs",
      "Product highlight: Gear that made the trip easier",
      "Budget breakdown: Flights, stay, food, activities",
      "CTA: Save or follow for more itineraries",
    ],
    suggestedCTA:
      '"Save this for your next long weekend" or "Follow for SG budget travel guides"',
    suggestedPostingStrategy:
      "Post 2-3x per week. Time posts ahead of long weekends and school holiday periods. Travel content has strong evergreen search value — optimise captions for discovery.",
    weeklyContentMix: [
      "Mon: Destination overview or packing video",
      "Wed: Budget breakdown or travel hack",
      "Fri: Itinerary walkthrough or travel product review",
      "Sat: Weekend getaway idea or day trip",
    ],
    doNotDo: [
      "Don't skip visa/SG passport entry requirements — it's the first question SG travellers ask",
      "Don't post unrealistic budgets — include ALL costs (transport, meals, SIM card)",
      "Don't ignore travel insurance and safety tips — practical SG travellers care about this",
      "Don't feature destinations that are hard to reach from Changi on a normal budget",
    ],
    personaMatch: "Perfect for a travel-loving creator who breaks down trips in practical, cost-conscious ways that resonate with Singaporean holiday planners.",
  },
  "lifestyle-brand-collab": {
    recommendedDirection:
      "Build a distinct personal brand that brands can clearly see the value of. SG brand managers look for creators who have a defined aesthetic, consistent engagement, and audience trust — not just follower count.",
    recommendedProductAngle:
      "Curate a lifestyle that naturally integrates product categories: home, food, fashion, wellness, travel. Show brands how their product fits into your daily SG life seamlessly.",
    suggestedHook:
      '"How I style my [space/routine/outfit] for a [scenario] day in SG — ft. [brand/product type if relevant]."',
    suggestedStructure: [
      "Hook: Aesthetic or lifestyle scenario reveal",
      "Setup: The SG-relevant context (WFH day, weekend errands, self-care Sunday)",
      "Integration: How product fits naturally into the scene",
      "Detail: What you love about it (authentic, not ad-speak)",
      "Results: The vibe or outcome of the day",
      "CTA: Engage around the lifestyle, not just the product",
    ],
    suggestedCTA:
      '"Which part of my routine would you try?" or "Tag a brand you want to see me work with"',
    suggestedPostingStrategy:
      "Post 3-4x per week with a consistent visual style. Quality over quantity. Every post should feel portfolio-worthy. Engage actively with brand accounts and industry hashtags.",
    weeklyContentMix: [
      "Mon: Lifestyle routine or aesthetic day-in-the-life",
      "Tue: Product moment (seeded/natural feature)",
      "Thu: Storytime or personal share (builds connection)",
      "Sat: Curated lifestyle post (brand-pitch quality)",
    ],
    doNotDo: [
      "Don't accept every brand deal — one off-brand collab can confuse your audience and hurt future deals",
      "Don't post inconsistent aesthetics — brand managers judge your grid at a glance",
      "Don't forget to tag brands you genuinely use — seeding leads to paid collabs",
      "Don't ignore engagement rates — SG brands care more about comments than follower count",
      "Don't copy other creators' style — brands want unique voices, not duplicates",
    ],
    personaMatch: "Ideal for a lifestyle creator ready to professionalise — someone who treats content like a portfolio and wants to attract quality brand partnerships.",
  },
  "beauty-brand-collab": {
    recommendedDirection:
      "Position yourself as a category expert, not just a reviewer. SG beauty brands look for creators who can educate, demonstrate, and drive genuine conversation — not just showcase products.",
    recommendedProductAngle:
      "Develop signature content series that brands can easily plug into: 'SG weather wear test,' 'office-to-dinner makeup,' 'under-S$[X] full face.' Make your format brand-friendly without losing authenticity.",
    suggestedHook:
      '"I built a full face of makeup using only [brand/category] products — here\'s how it held up through a full SG workday + dinner."',
    suggestedStructure: [
      "Hook: The challenge or format concept",
      "Context: Why this format matters (weather, budget, occasion)",
      "Application: Full product demo with technique tips",
      "Wear test: Check-ins through the day (natural lighting)",
      "Verdict: What impressed you, what you'd change",
      "CTA: Engage + subtly signal brand-friendliness",
    ],
    suggestedCTA:
      '"Which product should I test next?" or "DM me if you want the full product list"',
    suggestedPostingStrategy:
      "Post 3-4x per week. Maintain a consistent content series that brands recognise. Engage with beauty brand accounts genuinely. Create a media kit and keep it updated monthly.",
    weeklyContentMix: [
      "Mon: Signature series episode (e.g., wear test, full-face challenge)",
      "Wed: Tutorial or technique-focused content",
      "Fri: Trend commentary or product news (shows category awareness)",
      "Sat: Behind-the-content or personal connection post",
    ],
    doNotDo: [
      "Don't post unlabelled ads — comply with ASA guidelines (SG brands check this)",
      "Don't only post when you have a paid collab — consistency attracts brands proactively",
      "Don't review products you haven't properly tested — brands notice credibility",
      "Don't badmouth competitor brands — SG beauty industry is small and word travels",
      "Don't neglect your media kit — have updated stats and brand-fit rationale ready",
    ],
    personaMatch: "Best for beauty creators who treat content seriously and are ready to transition from free-product seeding to paid brand partnerships.",
  },
};

const fallback: GeneratorOutput = {
  recommendedDirection:
    "Focus on authentic, relatable content that addresses a specific Singapore audience need. Build trust through honest recommendation framing.",
  recommendedProductAngle:
    "Choose a product angle that highlights practical daily-use value in Singapore context — convenience, weather-appropriateness, or value-for-money.",
  suggestedHook:
    "\"I tried [this] for [time period] in Singapore — here's my honest take.\"",
  suggestedStructure: [
    "Hook: Relatable pain point or curiosity trigger",
    "Context: Why this matters for SG audience",
    "Discovery/Test: Real usage on camera",
    "Verdict: Honest assessment with proof",
    "CTA: Engage or convert",
  ],
  suggestedCTA:
    "\"Save for later\" or \"Comment your experience below\"",
  suggestedPostingStrategy:
    "Post 3-4x per week consistently. Mix growth hooks with conversion content. Use local hashtags and trending sounds.",
  weeklyContentMix: [
    "Growth hook post (Mon/Tue)",
    "Conversion / product post (Wed/Thu)",
    "Community / engagement post (Fri/Sat)",
    "Rest day (Sun)",
  ],
  doNotDo: [
    "Don't use hard-sell language — SG audiences value authenticity",
    "Don't skip local context — humidity, HDB living, office culture matter",
    "Don't over-polish your content — 'real' beats 'perfect' on TikTok",
  ],
  personaMatch: "Adaptable across multiple creator personas. Adjust hook and CTA based on your specific niche and audience.",
};

export function generateRecommendation(input: GeneratorInput): GeneratorOutput {
  const { creatorNiche, goal } = input;
  const key = `${creatorNiche}-${goal}`;
  const specific = recommendations[key];
  if (specific) {
    return { ...fallback, ...specific };
  }
  // Try niche-only match
  const nicheRecs = Object.entries(recommendations).find(([k]) =>
    k.startsWith(creatorNiche)
  );
  if (nicheRecs) {
    return { ...fallback, ...nicheRecs[1] };
  }
  return fallback;
}
