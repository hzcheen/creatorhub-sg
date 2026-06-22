import type { Product } from "@/types";

export const products: Product[] = [
  {
    id: "prod-001",
    name: "Cushion Foundation SPF50+ PA++++",
    slug: "cushion-foundation-spf50",
    category: "beauty",
    audience: ["gen-z", "millennials", "working-adults"],
    contentPotential: 9,
    conversionPotential: 8,
    brandCollabSuitability: 9,
    beginnerFriendly: 7,
    recommendedCreatorNiche: ["beauty", "lifestyle"],
    recommendedContentFormat: [
      "first-impression",
      "product-review",
      "comparison",
      "grwm",
    ],
    sgRelevance: 10,
    priceBand: "$$",
    trendStatus: "hot",
    whyPromising:
      "Cushion foundations with high SPF are exploding in Singapore because they solve two problems at once: coverage and sun protection. The tropical humidity makes traditional foundations melt, but cushion formulas designed for Asian skin hold up better. Local beauty creators are driving massive engagement with 'wear test in SG weather' content, and brands are actively seeding products to micro KOLs. The category has strong affiliate commission rates (8-15%) and high repeat purchase behavior, making it ideal for both growth and conversion content.",
    recommendedPersona:
      "A beauty micro KOL (5k-20k followers) who is comfortable showing bare skin and doing honest wear tests. Posts in a mix of English and Singlish for maximum relatability. Known for 'real review' style content rather than polished brand ads. Ideal posting frequency: 3-4x per week.",
    consumerPainPoints: [
      "Foundation melting off within 2-3 hours in Singapore humidity",
      "Difficulty finding the right shade match for Asian skin tones (too pink, too yellow)",
      "Products marketed as 'long-wear' that don't survive a full office-to-dinner day",
      "Cakey finish after touch-ups, especially around the nose and T-zone",
      "Sunscreen reapplication dilemma: can't reapply over makeup without ruining it",
      "Decision paralysis: too many cushion options flooding the market with similar claims",
    ],
    whyAudienceCare:
      "Singapore audiences are obsessed with looking fresh and put-together despite the brutal humidity. A foundation that genuinely lasts through MRT commutes, office air-con, and outdoor lunch breaks is the holy grail. Viewers save these reviews, send them to friends, and come back to check updates — the retention metrics on cushion foundation content are consistently 2-3x higher than other beauty categories. Plus, the price point (S$25-S$65) hits the sweet spot where viewers will impulse-buy based on a single good review.",
    contentAngles: [
      {
        label: "The 8-Hour SG Wear Test",
        description:
          "Apply the cushion at 8am, film check-ins every 2 hours through a full Singapore day — MRT commute, office air-con, lunch at hawker centre, post-work drinks. Show close-ups of the T-zone, nose, and under-eye area each time. End with a honest verdict and a side-by-side comparison of morning vs evening.",
        hookExample:
          '"I wore this cushion foundation for 8 hours in Singapore and the results at 6pm shocked me."',
        hookVariants: [
          '"I tested this cushion on a 34°C Singapore day — here is hour 2, hour 4, hour 6, hour 8."',
          '"Your foundation melts by 10am? This one did not. Full 8-hour wear test in SG humidity."',
          '"8 hours, no touch-ups, no powder. This cushion survived my worst SG commute day."',
        ],
        shots: [
          { label: "Morning application", description: "8am natural window light, show bare skin → cushion application, note shade used" },
          { label: "Midday check (hour 4)", description: "12pm after MRT + office air-con, close-up T-zone and nose, no touch-up" },
          { label: "Afternoon check (hour 6)", description: "2pm after outdoor lunch, show oil control and any separation", isWarning: true },
          { label: "Evening reveal (hour 8)", description: "6pm side-by-side: morning fresh application vs now, same lighting same angle" },
          { label: "Blot test on camera", description: "Press blotting paper to T-zone, show result — prove oil control level" },
        ],
        refVideos: [
          { creator: "@byrdiebeauty", title: "Foundation Wear Test 12 Hours", platform: "TikTok", learnNote: "Learn: hourly check-in format + consistent lighting technique for wear tests", url: "" },
          { creator: "@dermdoctor", title: "Best Foundations for Oily Skin", platform: "TikTok", learnNote: "Learn: how to talk about oil control without sounding like an ad — clinical but relatable tone", url: "" },
        ],
        hashtags: ["#SGTikTok", "#CushionReview", "#WearTestSG", "#SGW beauty", "#FoundationReview"],
        tips: [
          "Film ALL check-ins with the same lighting and camera angle — inconsistency kills trust",
          "Use on-screen text timestamps (8am / 12pm / 2pm / 6pm) so viewers can track the timeline",
          "Do NOT touch up between check-ins — the rawness IS the content value",
        ],
        warnings: [
          "⚠ Must film outdoors at least once (MRT, hawker centre, walk) — air-con-only tests are meaningless for SG audiences",
          "⚠ Do not use beauty filter or skin smoothing — SG viewers detect it instantly and will call you out in comments",
        ],
      },
      {
        label: "Shade Match Rescue",
        description:
          "Compare 3-4 popular cushion shades on Asian skin, swatching on jawline and neck. Show how each shade oxidises over 30 minutes (a common issue). Help viewers find their actual match by referencing other popular foundations they might own ('if you're NC25 in MAC, you're shade #23 in this').",
        hookExample:
          '"Stop buying the wrong cushion shade. Here is how to actually match your skin tone in 30 seconds."',
        hookVariants: [
          '"I swatched every shade of this cushion on Asian skin — here is the only one that did NOT turn orange."',
          '"The shade matching mistake 90% of SG girls make when buying cushion foundation."',
        ],
        shots: [
          { label: "All shades arm swatch", description: "Swatch all available shades in a row on jawline/neck, natural window light" },
          { label: "30-min oxidation check", description: "Same swatches after 30 min — show which shades darkened or turned orange", isWarning: true },
          { label: "Face match demo", description: "Apply the correct shade to half the face, show blend into neck — the perfect match moment" },
          { label: "Cross-reference chart", description: "On-screen text showing equivalent shades in MAC, Estée Lauder, Maybelline for reference" },
        ],
        refVideos: [
          { creator: "@glowbyramon", title: "How to Find Your Foundation Shade", platform: "TikTok", learnNote: "Learn: shade matching technique + oxidation explanation format", url: "" },
        ],
        hashtags: ["#SGTikTok", "#ShadeMatch", "#AsianSkinTone", "#SGW beauty", "#CushionFoundation"],
        tips: [
          "Reference other foundation shades viewers already own — 'If you are NC25 in MAC, try shade #23' converts better than vague descriptions",
          "Film shade comparisons on at least 2 different skin tones if possible — SG is multi-ethnic",
        ],
        warnings: [
          "⚠ Do not rely on brand shade charts — always show real swatches; brand charts are notoriously inaccurate for Asian undertones",
          "⚠ Check shades in natural daylight, not ring light — warm artificial light distorts undertone perception",
        ],
      },
      {
        label: "Cushion vs Cushion: The Ultimate Showdown",
        description:
          "Pick 3 best-selling cushion foundations (drugstore to luxury) and wear each on a different day under similar conditions. Compare finish, coverage, longevity, and value for money. Give clear 'best for oily skin', 'best for dry skin', 'best budget' picks so every viewer gets a recommendation.",
        hookExample:
          '"I tested the 3 most viral cushion foundations in Singapore — only ONE survived the hawker centre test."',
        hookVariants: [
          '"S$15 vs S$35 vs S$65 cushion foundation — I wore each for 8 hours in SG weather. Guess which won."',
          '"3 best-selling cushions in Singapore. Same day, same weather, same face. Only 1 is worth your money."',
        ],
        shots: [
          { label: "Product lineup", description: "All 3 cushions side by side with price labels in SGD on screen" },
          { label: "Split-screen wear test", description: "Different day, same lighting — show Day 1 (Product A), Day 2 (Product B), Day 3 (Product C) side by side" },
          { label: "Category winner cards", description: "On-screen text: 'Best for oily skin: X', 'Best budget: Y', 'Best overall: Z'" },
          { label: "The loser", description: "Show which one failed and why with evidence — be specific about what went wrong" },
        ],
        refVideos: [
          { creator: "@roseandben", title: "Foundation Battle: Drugstore vs High End", platform: "TikTok", learnNote: "Learn: multi-product comparison structure + honest loser reveal technique", url: "" },
          { creator: "@makeupbymario", title: "Best Foundations 2025", platform: "YouTube", learnNote: "Learn: professional makeup artist comparison criteria", url: "" },
        ],
        hashtags: ["#SGTikTok", "#CushionShowdown", "#BeautyBattle", "#SGW beauty", "#WorthItOrNot"],
        tips: [
          "Include price per gram/ml comparison — SG buyers care about unit economics",
          "Keep the 'loser' callout honest but fair — mention who it might still work for",
          "Use a consistent scoring rubric across all products for credibility",
        ],
        warnings: [
          "⚠ Reviewing without wearing each product for at least a full day is incomplete — viewers can tell",
          "⚠ Do not accept free products for comparison content — independence is the entire value proposition",
        ],
      },
      {
        label: "The 'No Filter' Before & After",
        description:
          "Start with completely bare face, apply only the cushion foundation (no concealer, no powder initially). Show real texture, pores, and coverage. Then build the rest of the makeup and show the final look. The key: absolutely no beauty filter or skin-smoothing effect. SG audiences can tell immediately and will call it out in comments.",
        hookExample:
          '"No filter. No concealer. Just this cushion foundation on my bare face. Here is what it actually looks like."',
        hookVariants: [
          '"I turned off every filter and zoomed in. This is what cushion foundation ACTUALLY looks like on real skin."',
          '"Bare face to cushion only — no concealer, no powder, no filter. The truth about this foundation."',
        ],
        shots: [
          { label: "Bare face baseline", description: "Clean, makeup-free face in natural window light — no filter, show everything" },
          { label: "Half-face application", description: "Apply cushion to only half the face first — show the coverage difference side by side", isWarning: true },
          { label: "Macro close-up", description: "Zoom in on pores, texture, fine lines — show what the cushion actually looks like up close" },
          { label: "Full face complete", description: "Finished look with rest of makeup, still no filter — final reveal" },
        ],
        refVideos: [
          { creator: "@katiejanehughes", title: "No Filter Foundation Review", platform: "TikTok", learnNote: "Learn: raw close-up filming technique + no-filter credibility building", url: "" },
        ],
        hashtags: ["#SGTikTok", "#NoFilter", "#RealSkinTexture", "#SGW beauty", "#CushionReview"],
        tips: [
          "Film near a window between 10am-2pm for the best natural light in Singapore",
          "The half-face reveal is the most engaging visual moment — make sure lighting is PERFECT for this segment",
          "Talk through your real thoughts as you apply — unscripted reactions are more trusted than rehearsed lines",
        ],
        warnings: [
          "⚠ ABSOLUTELY NO beauty filter or skin smoothing — this is the #1 rule of this format",
          "⚠ Do not use concealer for the half-face comparison — you are demonstrating what the cushion itself covers",
        ],
      },
      {
        label: "Budget vs Luxury: Worth the Splurge?",
        description:
          "Compare a S$15 drugstore cushion with a S$65 luxury cushion. Do a blind test first (apply one on each side of the face, ask viewers to guess which is which). Then reveal and discuss: Is the luxury one 4x better? Who should save and who should splurge? Wrap with clear purchase advice based on budget and skin type.",
        hookExample:
          '"I put a S$15 and a S$65 cushion foundation on each side of my face — can you tell which is which?"',
        hookVariants: [
          '"Blind test: one side of my face has S$15 cushion, the other has S$65. You guess which is which."',
          '"I tested the cheapest and most expensive cushion at Watsons SG — the winner surprised even me."',
        ],
        shots: [
          { label: "Both products reveal", description: "Hold up both products with prices on screen — S$15 vs S$65" },
          { label: "Blind application", description: "Apply the cheaper on left, expensive on right — do NOT reveal which is which yet" },
          { label: "Side-by-side comparison", description: "Split screen: left vs right face after application, after 4 hours, after 8 hours" },
          { label: "Big reveal", description: "Finally reveal which is which — build suspense, this is the peak engagement moment" },
          { label: "Verdict card", description: "On-screen summary: 'Worth the splurge if you care about X', 'Save with the budget if you care about Y'" },
        ],
        refVideos: [
          { creator: "@jessicavu", title: "$8 vs $68 Foundation Blind Test", platform: "TikTok", learnNote: "Learn: blind test format structure + price reveal timing for maximum viewer retention", url: "" },
        ],
        hashtags: ["#SGTikTok", "#BudgetVsLuxury", "#WorthItSG", "#SGW beauty", "#BlindTest"],
        tips: [
          "The reveal moment is the most replayed part — build it up with a pause before telling viewers",
          "If the budget one wins, the shock value drives massive sharing",
          "Include where to buy both in SG with current prices — make it immediately actionable",
        ],
        warnings: [
          "⚠ Do not accept either product for free — this format only works if you bought both yourself",
          "⚠ Do not trash the expensive one just for views — be fair about what the premium price actually gets you",
        ],
      },
    ],
    hookLines: [
      '"I test foundations for a living and this cushion shocked me."',
      '"Your foundation is melting because of this one mistake."',
      '"The cushion foundation that survived a 35°C Singapore day."',
      '"Stop buying viral cushions before watching this."',
      '"I asked 100 Singapore girls their favourite cushion — here is the top 3."',
      '"Why your cushion foundation looks cakey by lunchtime."',
      '"Brands don\'t want you to know this about cushion foundations."',
      '"My cushion foundation collection after 2 years of testing — the only 3 worth buying."',
      '"The cushion foundation hack Sephora staff won\'t tell you."',
      '"SPF in your cushion is NOT enough — here is why."',
    ],
    titleDirections: [
      "The ONLY Cushion Foundation You Need in SG Weather",
      "8-Hour Wear Test: [Brand] Cushion in Singapore Heat",
      "Cushion Foundation Showdown: S$15 vs S$65",
      "How to Pick the Right Cushion Shade for Asian Skin",
      "Cushion Foundation That WON'T Melt in Humidity",
      "Honest Review: [Brand] Cushion After 2 Weeks",
      "The Best Cushion Foundation for Oily Skin in SG",
      "No Filter: What This Cushion Actually Looks Like Up Close",
      "Beginner's Guide to Cushion Foundation | SG Edition",
      "Is This Viral Cushion Foundation Worth the Hype?",
    ],
    scriptStructures: [
      {
        format: "The 60-Second Wear Test Update",
        duration: "45-60s",
        flow: [
          "0-3s: Hook — face close-up at end of day, 'This is my face after 8 hours in this cushion.'",
          "3-8s: Quick morning application clip (sped up), note the time and weather.",
          "8-20s: Midday check-in (4 hours) — show T-zone, commentary on oil control.",
          "20-35s: End-of-day check-in (8 hours) — full face close-up, show wear areas.",
          "35-50s: Side-by-side morning vs evening comparison with honest verdict.",
          "50-60s: CTA — 'Save this for your next Sephora trip.'",
        ],
        notes:
          "Film all check-ins with the same lighting and angle. Do NOT touch up between check-ins. The rawness is the content value. Use on-screen text for time stamps.",
      },
      {
        format: "The 3-Product Comparison Reel",
        duration: "60-90s",
        flow: [
          "0-5s: Hook — hold up all 3 cushions, 'I tested 3 viral cushions so you don't have to.'",
          "5-15s: Product introductions — name, price, SPF, key claim (quick on-screen text).",
          "15-30s: Application comparison — apply each to a different day with similar conditions; show side-by-side split screen of results.",
          "30-55s: Category winners — 'Best for oily skin: X', 'Best budget: Y', 'Best overall: Z' with quick reason for each.",
          "55-75s: The loser — which one failed and why. Be specific ('oxidised 3 shades darker by lunch').",
          "75-90s: Final verdict and CTA — 'Link in bio for full reviews.'",
        ],
        notes:
          "Use a split-screen or transitions to make the comparison visual. Include price and SPF as on-screen text throughout. Keep the 'loser' callout honest but fair — explain who it might still work for.",
      },
      {
        format: "The GRWM + Honest First Impression",
        duration: "60-120s",
        flow: [
          "0-5s: Hook — 'I am trying the viral [brand] cushion foundation for the first time.'",
          "5-15s: Unbox and show packaging, shade, texture (use macro close-up of the puff and cushion).",
          "15-30s: Apply to half the face first — show the difference. Comment on coverage, finish, shade match in real time.",
          "30-50s: Complete the full face. No filter. Show real texture in natural light (go near a window).",
          "50-80s: First impressions verdict — what surprised you, what disappointed. Rate on the spot.",
          "80-100s: Wear prediction — 'I think this will last X hours' and plan to update in comments or a follow-up video.",
          "100-120s: CTA — 'Would you try this? Comment below.'",
        ],
        notes:
          "This format works best with strong natural lighting (film near a window around 10am-2pm). The 'half face' application is the most engaging visual moment — make sure lighting is good for this segment. Keep the commentary natural and unscripted; viewers value real reactions over rehearsed lines.",
      },
    ],
    ctaSuggestions: [
      {
        type: "comment",
        text: '"Which cushion foundation do you use? Drop it in the comments — I might test it next."',
        context:
          "Use after a wear test or comparison video. Drives comments and gives you content ideas for future posts. Works because SG viewers love sharing their own product recommendations.",
      },
      {
        type: "click-link",
        text: '"I linked this cushion and my shade match guide in my bio. Save this video so you remember to check when you are shopping."',
        context:
          "Best used in review or recommendation content. The 'save' instruction is important — cushion purchases are often considered buys, not instant impulse buys, so viewers need a reminder.",
      },
      {
        type: "follow",
        text: '"I test a new cushion foundation every week so you do not waste money on bad ones. Follow for honest reviews from a real SG girl."',
        context:
          "Effective as a series branding CTA. Tells the viewer exactly what value they get by following. Works best at the end of a strong review that delivered real value.",
      },
    ],
    bestFormatRecs: [
      "First Impression / GRWM — highest engagement for new product launches",
      "Wear Test Update — strongest retention and save rates",
      "Comparison / Showdown — best for conversion and affiliate link clicks",
      "No-Filter Review — builds the most long-term trust with your audience",
      "Shade Match Guide — evergreen content that gets search traffic for months",
      "Budget vs Luxury — high share rate among budget-conscious SG shoppers",
    ],
    growthVsConversion:
      "This product is a rare case of high growth AND high conversion potential, but the strategy needs to be sequenced. Start with growth content: wear tests, first impressions, and no-filter reviews to build trust and following. Once you have a base of 5-10 cushion-related posts with consistent engagement, introduce conversion content: detailed comparisons with affiliate links and 'best of' roundups. The key insight for Singapore: viewers need to see a product survive the local climate before they buy. One wear test video showing the cushion lasting through a 35°C hawker centre lunch is worth more than 10 polished brand ads. The most successful SG beauty creators follow a 70/30 ratio: 70% growth content (reviews, tests, tips) to 30% conversion content (comparisons, roundups with links).",
    brandCollabAngle:
      "Cushion foundation is one of the highest-paying beauty categories for brand collabs in Singapore, second only to skincare. Brands are shifting budget from mega KOLs to micro KOLs (5k-50k followers) because the engagement rates and conversion rates are consistently higher. When pitching brands, position yourself as a 'real results in SG weather' creator — run a wear test of their product, document it honestly, and share conversion data if you drive sales. Brands value this authenticity angle because SG consumers are increasingly skeptical of polished brand content. The sweet spot for rate cards: S$300-S$800 per dedicated post for micro KOLs, S$800-S$2,500 for mid-tier. Bundled packages (1 review + 1 GRWM + 1 wear test update) command 2-2.5x the single-post rate.",
    whatToAvoid: [
      "Using beauty filters or skin smoothing — SG audiences detect it instantly and will call you out in comments, destroying your credibility",
      "Reviewing without wearing the product for at least 4 hours — a 'first impression only' review for a foundation is incomplete and viewers know it",
      "Claiming 'full coverage' when the product is medium coverage — misrepresenting product performance is the fastest way to lose trust in the beauty niche",
      "Skipping the shade name/number in the video — viewers need this to make purchase decisions and will be frustrated if they have to dig for it",
      "Only reviewing luxury cushions — this alienates the large budget-conscious SG beauty audience; mix price points for inclusivity",
      "Forgetting to mention the SPF rating and whether it's enough for SG sun — this is a key purchase consideration for local viewers",
      "Posting only positive reviews — audiences trust creators who occasionally say 'this one is not worth your money' more than those who love everything",
    ],
    complianceNotes:
      "All sponsored cushion foundation content in Singapore must comply with the Advertising Standards Authority of Singapore (ASAS) guidelines. Clearly disclose paid partnerships with #ad or #sponsored placed visibly (not buried in hashtag clutter). For affiliate links (Shopee, Lazada, brand websites), disclose that you may earn a commission. Do not make sun protection claims beyond what the product's labeled SPF rating supports — stating 'this SPF50+ cushion is enough for a full day outdoors' without reapplication context could be misleading. Health Sciences Authority (HSA) classifies sunscreen products with SPF above certain thresholds differently; ensure you are not inadvertently making therapeutic claims. If a viewer asks whether a product is 'safe for pregnancy' or 'safe for eczema-prone skin', respond that they should consult a doctor — do not give medical advice.",
    globalHashtags: ["#SGTikTok", "#SGWbeauty", "#CushionFoundation", "#BeautyReviewSG", "#TikTokMadeMeBuyIt"],
    trilingualName: {
      en: "Cushion Foundation SPF50+ PA++++",
      zh: "气垫粉底 SPF50+ PA++++",
      ms: "Kusyen Foundation SPF50+ PA++++",
    },
  },
  {
    id: "prod-002",
    name: "Portable Bladeless Neck Fan",
    slug: "portable-bladeless-neck-fan",
    category: "gadgets",
    audience: ["gen-z", "millennials", "working-adults", "students"],
    contentPotential: 8,
    conversionPotential: 9,
    brandCollabSuitability: 7,
    beginnerFriendly: 9,
    recommendedCreatorNiche: ["gadgets", "lifestyle", "travel"],
    recommendedContentFormat: [
      "unboxing",
      "demo",
      "comparison",
      "product-review",
    ],
    sgRelevance: 10,
    priceBand: "$",
    trendStatus: "rising",
    whyPromising:
      "Neck fans have become the unofficial Singapore summer essential, especially for commuters, outdoor workers, and students. The bladeless models (no hair-tangling risk) are the new upgrade cycle driving repeat purchases. With Singapore's year-round heat and humidity, this is an evergreen category with seasonal spikes during the hotter months (May-August). The price point (S$15-S$50) makes it an easy impulse buy from TikTok Shop, and the visual nature of the product (on-body, moving parts, LED displays on some models) creates naturally engaging short-form content. Conversion rates on neck fan content are exceptionally high because the pain point (being hot and sweaty) is universal and immediate in Singapore.",
    recommendedPersona:
      "A lifestyle or tech gadget creator who films outdoors (hawker centres, walking tours, park explorations). Should be comfortable showing the product in real Singapore environments: MRT platforms, bus stops, outdoor pasar malams. A student or young working adult persona works best — relatable and budget-conscious. Posting 2-3x per week is sufficient as gadget content has longer shelf life.",
    consumerPainPoints: [
      "Arriving at the office or school drenched in sweat from the morning commute",
      "Traditional handheld fans require holding, which is inconvenient when carrying bags, using phone, or eating",
      "Hair getting caught in bladed fans — a real safety and comfort concern especially for longer-haired users",
      "Cheap neck fans that are noisy, making them unusable in office or library settings",
      "Battery dying mid-day when you need it most (outdoor events, long queues, theme parks)",
      "Bulky designs that look awkward and are uncomfortable to wear for extended periods",
    ],
    whyAudienceCare:
      "Every Singaporean has experienced the discomfort of walking from the MRT to the office, standing at a bus stop, or queuing at a hawker centre in the mid-day heat. A neck fan is not a luxury gadget — it is a daily quality-of-life upgrade for anyone living in Singapore. The content resonates because it solves an immediate, relatable problem. Viewers tag their friends with 'we need this' or 'buying this for our next USS trip', driving natural sharing. The product is also an excellent gift item, boosting sales during festive periods (Christmas, Valentine's Day, graduations).",
    contentAngles: [
      {
        label: "The SG Commuter Challenge",
        description:
          "Wear the neck fan during a real Singapore commute: walk to MRT (10 min), wait on platform (5 min), crowded train ride (20 min), walk to office (10 min). Rate the fan on cooling power, noise level, battery drain, and comfort. Film in first-person POV so viewers feel like they are experiencing the commute with you.",
        hookExample:
          '"I wore this neck fan for my entire MRT commute — here is what happened to the battery and my sweat level."',
      },
      {
        label: "3 Neck Fans Under S$30: Which One Wins?",
        description:
          "Buy 3 popular budget neck fans from Shopee/Lazada. Unbox, compare build quality, test noise level (use a decibel meter app), measure battery life under same conditions, and rate comfort. Crown a winner and explain why the others lost. Include direct shopping links.",
        hookExample:
          '"I bought the 3 best-selling neck fans on Shopee SG and tested them side by side — the winner surprised me."',
      },
      {
        label: "Bladed vs Bladeless: Is It Worth the Upgrade?",
        description:
          "Compare a traditional bladed neck fan (S$12) with the new bladeless model (S$30). Test cooling, noise, battery, comfort, and hair safety (show a demo with long hair near the blades). Answer the question every neck fan owner has: should I upgrade?",
        hookExample:
          '"I have been using the wrong neck fan for 2 years — here is why bladeless is better (with proof)."',
      },
      {
        label: "Neck Fan at Universal Studios: Full Day Test",
        description:
          "Take the neck fan to USS (Universal Studios Singapore) for a full day from opening to closing. Queue in the sun, walk between zones, eat outdoors. Track battery level at key moments and whether you need to recharge mid-day. Show how it handles the ultimate SG outdoor experience.",
        hookExample:
          '"I wore this neck fan for 10 hours at Universal Studios Singapore. The battery died at the WORST moment."',
      },
      {
        label: "Gift Guide: Best Neck Fans for Every Singaporean",
        description:
          "Curate a gift guide video: 'Best for students (budget, quiet for library)', 'Best for office workers (sleek, professional look)', 'Best for outdoor workers (longest battery, highest cooling)', 'Best for travelers (compact, USB-C charging)'. Show each in its real use context. Perfect for December gifting season.",
        hookExample:
          '"The perfect S$25 gift every Singaporean will actually use — best neck fans for every type of person."',
      },
    ],
    hookLines: [
      '"This S$20 gadget changed my Singapore commute forever."',
      '"Stop buying neck fans on Shopee before watching this."',
      '"I tested 5 neck fans in SG heat — only 2 are worth your money."',
      '"The neck fan that does not tangle your hair (finally)."',
      '"Why your neck fan battery dies so fast and how to fix it."',
      '"My neck fan lasted 10 hours at USS — here is which one."',
      '"This neck fan is so quiet my boss did not notice I was wearing it in the office."',
      '"The S$12 neck fan vs the S$45 one — is the expensive one worth it?"',
      '"3 neck fan mistakes every Singaporean makes."',
      '"The bladeless neck fan trend: worth the hype or a gimmick?"',
    ],
    titleDirections: [
      "Best Neck Fan for Singapore Commuters | Honest Review",
      "S$20 Neck Fan That Lasts 10 Hours | Full Day Test",
      "Neck Fan Showdown: Budget vs Premium in SG Weather",
      "Bladed vs Bladeless Neck Fan — Which One Is Safer?",
      "The Ultimate Neck Fan Gift Guide for Singaporeans",
      "I Wore a Neck Fan at USS for 10 Hours | Battery Test",
      "3 Best Neck Fans Under S$30 on Shopee SG",
      "Quietest Neck Fan for Office & Library | Noise Test",
      "The Neck Fan Hack That Doubles Your Battery Life",
      "Is This Viral Neck Fan Worth the Hype? | SG Review",
    ],
    scriptStructures: [
      {
        format: "The 30-Second 'Buy This' Reel",
        duration: "25-35s",
        flow: [
          "0-3s: Hook — sweating face-wipe moment, then cut to neck fan turning on with relief expression.",
          "3-8s: Show the pain point — commute, outdoor queue, lunch without fan.",
          "8-15s: Product reveal — wear it, show key features (bladeless, USB-C, quiet) with on-screen text.",
          "15-25s: Quick test montage — noise test (decibel reading on screen), battery indicator, cooling power demo with tissue/paper.",
          "25-30s: Price reveal with surprised/impressed reaction.",
          "30-35s: CTA — 'Link in bio. Your future non-sweaty self will thank you.'",
        ],
        notes:
          "This format works extremely well for impulse-buy products. Keep it punchy and visual. Use on-screen text for all key specs — many viewers watch without sound. Show the price clearly — the affordability is a major conversion driver.",
      },
      {
        format: "The Deep-Dive Comparison",
        duration: "90-120s",
        flow: [
          "0-5s: Hook — all products laid out, 'I bought X neck fans so you do not have to waste money.'",
          "5-15s: Quick intro of each with price on screen.",
          "15-40s: Category-by-category testing: noise (decibel meter), cooling (tissue test), battery (timelapse drain test), comfort (wear each for 5 min and rate).",
          "40-65s: Build quality comparison — show close-ups of materials, hinges, buttons.",
          "65-90s: Winner announcement per category — 'Best budget: X', 'Best battery: Y', 'Best overall: Z'.",
          "90-110s: Which one you kept and use personally — the ultimate endorsement.",
          "110-120s: CTA — 'Full links in bio. Save this if you are shopping later.'",
        ],
        notes:
          "A decibel meter app on your phone is sufficient for the noise test — viewers love seeing objective measurements. The 'which one I kept' moment is the most trusted part of the video; don't skip it. Include Shopee/Lazada screenshots showing real prices for credibility.",
      },
      {
        format: "The Day-in-the-Life Product Test",
        duration: "45-75s",
        flow: [
          "0-5s: Hook — 'I am wearing this neck fan for a full day — let us see if it survives.'",
          "5-10s: Morning commute clip — walking outdoors, MRT platform, battery level on screen.",
          "10-20s: Midday outdoor lunch — hawker centre, no shade. Check noise and cooling.",
          "20-30s: Afternoon errands — walking between places, how it handles prolonged wear.",
          "30-45s: Evening check-in — battery status, comfort after 8+ hours on neck, any issues that emerged.",
          "45-60s: Overall rating — rate 1-10 across cooling, battery, noise, comfort, and value.",
          "60-75s: CTA — 'Would you use this daily? Comment below.'",
        ],
        notes:
          "Vlog style with timestamps overlaid on screen. Film in real Singapore locations — the authenticity of the setting adds credibility. If the battery dies during the day, don't hide it — show it and comment on whether it's a dealbreaker at the price point.",
      },
    ],
    ctaSuggestions: [
      {
        type: "click-link",
        text: '"I linked my top 3 neck fans (from S$15) in my bio. Save this video so you remember which one to buy."',
        context:
          "Best for comparison or roundup content. The 'from S$X' price anchor draws clicks. Asking viewers to save increases the chance they will come back and purchase later.",
      },
      {
        type: "comment",
        text: '"Which one would you buy — the budget option or the premium one? Tell me in the comments."',
        context:
          "Works after a comparison video. The binary choice is easy to answer, which drives higher comment rates. Comments about price preference also give you audience insight for future content.",
      },
      {
        type: "share",
        text: '"Tag a friend who is always complaining about the Singapore heat — they need this."',
        context:
          "High shareability CTA because the pain point (SG heat) is universally relatable. Works best in content that shows the product in real local environments.",
      },
    ],
    bestFormatRecs: [
      "Unboxing + First Impressions — great for new product launches and trending items",
      "Side-by-Side Comparison — drives the highest conversion (Shopee/Lazada affiliate clicks)",
      "Day-in-the-Life Test — best for building deep trust and demonstrating real-world use",
      "Quick 'Buy This' Reel — highest viral potential and impulse purchase conversion",
      "Gift Guide / Roundup — seasonal spikes in views during Nov-Dec gifting season",
    ],
    growthVsConversion:
      "Neck fans sit in a sweet spot for the SG market: high viral potential (everyone relates to the heat) AND high conversion (affordable impulse buy). Start with growth content: relatable commute/lifestyle videos that show the product naturally. These have high share rates because viewers tag friends. Once a growth video gains traction, immediately follow up with a comparison or 'which one to buy' conversion video linked in the comments. The fastest path to monetisation: post a 'problem awareness' video (sweaty commute, dying in heat) without showing the product, then follow up 2-3 days later with the 'solution' video featuring the neck fan with affiliate link. This two-part strategy has driven 3-5x higher conversion rates than single-video approaches. During hot months (May-Aug), increase posting frequency to capitalise on the seasonal demand spike.",
    brandCollabAngle:
      "Neck fan brands (both established electronics brands and white-label Shopee brands) are aggressively marketing on TikTok Shop in Singapore. The category is competitive, which means brands need creators who can differentiate their product and drive direct sales. Your leverage as a creator: brands are willing to send free units (keep them for comparison content) and pay for dedicated reviews. Most neck fan brands operate on a commission basis through TikTok Shop affiliate program (5-15% per sale). For direct brand deals, rate cards typically range S$150-S$500 per post depending on follower count and engagement rate. A strong niche: become the 'neck fan expert' who tests and ranks every new model — this positions you for multi-brand deals and makes your affiliate links more trusted.",
    whatToAvoid: [
      "Reviewing only one neck fan without any comparison context — viewers can't tell if it is actually good or just the only one you have tried",
      "Filming a neck fan video in an air-conditioned room (studio, bedroom, cafe) — the product's entire value proposition is cooling in HOT environments, so test it outdoors",
      "Claiming 'whisper quiet' unless you have a decibel measurement to back it up — noise level is a top purchase consideration and viewers will notice a misleading claim",
      "Not mentioning battery life in real numbers (hours) — 'lasts a long time' is meaningless; say 'lasts 4 hours on max speed, 8 hours on low'",
      "Using a neck fan video filmed in another country's climate without noting the difference — a fan that works in 25°C weather may fail in 35°C SG heat",
      "Overlooking comfort for different neck sizes — what works for you may not work for everyone; acknowledge this limitation",
    ],
    complianceNotes:
      "Neck fans sold in Singapore must comply with Enterprise Singapore's Consumer Protection (Safety Requirements) Registration. If reviewing, note whether the product has the SAFETY Mark (required for certain electrical products). For TikTok Shop affiliate promotions, clearly disclose the commercial relationship per ASAS guidelines. When making comparative claims ('better than X brand'), ensure you have used both products and can substantiate the comparison — unsubstantiated comparative claims can be challenged under the Consumer Protection (Fair Trading) Act. Battery life claims must be based on your actual testing, not the manufacturer's marketing material — if your real-world test differs from the advertised claim, point this out. If using the neck fan while charging (power bank), mention any safety considerations about using electrical products near the neck/face area.",
  },
  {
    id: "prod-003",
    name: "Salted Egg Snack Bundle",
    slug: "salted-egg-snack-bundle",
    category: "food",
    audience: ["gen-z", "millennials", "working-adults", "students", "homebody"],
    contentPotential: 9,
    conversionPotential: 8,
    brandCollabSuitability: 6,
    beginnerFriendly: 10,
    recommendedCreatorNiche: ["food", "lifestyle"],
    recommendedContentFormat: [
      "unboxing",
      "first-impression",
      "comparison",
      "listicle",
    ],
    sgRelevance: 10,
    priceBand: "$",
    trendStatus: "evergreen",
    whyPromising:
      "Salted egg is arguably Singapore's most iconic food obsession — from chips to fish skin to instant noodles, anything coated in salted egg sauce sells. The snack category is evergreen because it rides on cultural nostalgia and local food identity rather than a passing trend. Content featuring salted egg snacks consistently outperforms other snack categories on SG TikTok because the flavor profile is uniquely familiar to local audiences. The low price point (S$3-S$12 per item) drives impulse purchases, especially during streaming sessions, gatherings, and festive periods (CNY, Hari Raya). Wholesale bundles are a growing trend as group-buy culture on TikTok and Telegram makes it easy for viewers to split orders.",
    recommendedPersona:
      "A food/lifestyle creator with a fun, casual style. The 'friend who always knows the best snacks' persona. Comfortable with taste-test reactions and honest 'this one not nice' verdicts. Mixes English and Singlish naturally. Posting 2-4x per week, ideally timed around late afternoon when snack cravings hit (3-5pm) or late evening (9-11pm) for the 'supper scroll' audience.",
    consumerPainPoints: [
      "Buying salted egg snacks that taste artificial or overly sweet — not the real salted egg flavor",
      "Paying premium prices (S$8-S$12) for a small bag of salted egg fish skin that contains mostly crumbs",
      "Not knowing which brands are actually good before blind-buying on Shopee or at the supermarket",
      "Getting tired of the same salted egg fish skin and wanting to discover new salted egg snacks",
      "Gifting dilemmas: salted egg snacks are a popular SG gift/souvenir but not all brands are gift-worthy in quality and packaging",
      "Missing the limited-time salted egg collabs at McDonald's, Irvins pop-ups, or seasonal releases — FOMO is real in this category",
    ],
    whyAudienceCare:
      "Salted egg snacks are a shared cultural experience for Singaporeans — it is not just a snack, it is a local food identity. Everyone has an opinion on which brand is best, and these opinions spark lively comment sections. The snack review format is low-barrier and high-engagement: viewers watch to validate their own preferences ('YES, Irvins is the best!') or discover new ones ('Didn't know this existed!'). Food content on TikTok has the added benefit of being mood-boosting — people watch snack content when they are winding down, making the audience more receptive and likely to engage. Plus, the affiliate potential is strong as TikTok Shop has a robust snacks and beverages category with commission rates of 5-12%.",
    contentAngles: [
      {
        label: "The Ultimate Salted Egg Snack Tier List",
        description:
          "Gather 10-15 salted egg snacks (chips, fish skin, nuts, crackers, popcorn, even cup noodles). Taste each one on camera and place them on a tier list: S (god-tier), A (buy again), B (okay only), C (won't buy), D (throw away). Explain each placement briefly. Make it interactive by asking viewers to argue with your rankings in comments.",
        hookExample:
          '"I ranked every salted egg snack I could find in Singapore — the S-tier shocked even me."',
      },
      {
        label: "Blind Taste Test: Real Salted Egg vs Fake",
        description:
          "Get 3 premium salted egg snacks (Irvins, Golden Duck, The Golden Duck Co.) and 3 budget/unknown-brand ones. Blind taste test each and try to guess which is which. Rate on: salted egg flavor authenticity, crunch, aftertaste, value for money. Reveal the brands after rating — the reveal moment is the video's peak engagement point.",
        hookExample:
          '"I blind-tasted 6 salted egg snacks — and I could NOT tell which was the expensive one."',
      },
      {
        label: "Salted Egg Snack Haul Under S$30",
        description:
          "Go to a supermarket (FairPrice, Cold Storage) or shop online (Shopee, Lazada) with a S$30 budget. See how many different salted egg snacks you can buy and do a quick review of each. Show the supermarket aisle or the delivery unboxing. The budget constraint makes the content relatable and practical.",
        hookExample:
          '"How many salted egg snacks can you buy in Singapore with S$30? The answer surprised me."',
      },
      {
        label: "Homemade Salted Egg Sauce: Worth the Effort?",
        description:
          "Make salted egg sauce from scratch (salted egg yolks, butter, curry leaves, chili padi) and compare it to store-bought snacks. Pour your homemade sauce over plain chips/fish skin and do a side-by-side with branded salted egg snacks. Answer: is homemade better, and is it worth the 45 minutes of cooking?",
        hookExample:
          '"I made salted egg sauce from scratch and poured it over chips — it is better than the S$12 bag?!"',
      },
      {
        label: "Salted Egg Snacks Around Asia: SG vs MY vs TH",
        description:
          "Source salted egg snacks from Singapore, Malaysia, and Thailand (can be bought online or brought back from trips). Compare the salted egg flavor interpretations across countries. SG tends to be richer and more indulgent, MY versions are often spicier, TH versions lean sweeter. A cultural flavor comparison that also serves as a snack discovery video.",
        hookExample:
          '"I tried salted egg snacks from Singapore, Malaysia, and Thailand — the difference is HUGE."',
      },
    ],
    hookLines: [
      '"I tried every salted egg snack at FairPrice so you do not have to."',
      '"The most overrated salted egg snack in Singapore."',
      '"This S$3 salted egg snack is better than the S$12 one."',
      '"Salted egg snacks ranked from worst to best (you will be angry at #7)."',
      '"I ate only salted egg snacks for 24 hours — here is what happened."',
      '"The salted egg snack that SINGAPOREANS are gatekeeping."',
      '"I asked 50 Singaporeans their favourite salted egg snack — the top 3 will shock you."',
      '"Stop buying Irvins before you try THIS cheaper alternative."',
      '"The salted egg snack hack that will save you S$50 a month."',
      '"New salted egg snacks at FairPrice — which ones are actually worth buying?"',
    ],
    titleDirections: [
      "Ultimate Salted Egg Snack Tier List | SG Edition",
      "Blind Taste Test: Best Salted Egg Snack in Singapore",
      "S$30 Salted Egg Snack Haul at FairPrice SG",
      "Salted Egg Snacks: SG vs Malaysia vs Thailand",
      "Homemade Salted Egg Sauce vs Store-Bought Snacks",
      "The Best Budget Salted Egg Snacks Under S$5",
      "Irvins vs Golden Duck: Which Salted Egg Is Better?",
      "New Salted Egg Snacks You NEED to Try in 2025",
      "Salted Egg Snacks Ranked by a Singaporean Foodie",
      "Best Salted Egg Snacks for Gifting | SG Souvenir Guide",
    ],
    scriptStructures: [
      {
        format: "The Tier List Ranking",
        duration: "60-90s",
        flow: [
          "0-5s: Hook — all snacks laid out, 'I am ranking every salted egg snack. You will disagree with me.'",
          "5-15s: Quick intro of all snacks with brand names on screen. Note the price of each for context.",
          "15-60s: Rapid ranking — taste each snack, give a 1-sentence verdict, and place on the tier list. Keep the pace fast; do not linger on any single snack for more than 5-7 seconds.",
          "60-75s: S-tier reveal — build anticipation for the top 2-3 snacks. Explain what makes them superior.",
          "75-85s: D-tier callout — the worst snack. Be funny about it but fair (mention what might appeal to someone else, even if you dislike it).",
          "85-90s: CTA — 'Do you agree? Fight me in the comments.'",
        ],
        notes:
          "Tier list format is one of the most engaging formats for food content because it invites disagreement and discussion. Prepare the tier list graphic in advance (use an overlay on screen). Make D-tier fun — the worst snack is often the most memorable and commented-on part of the video. Have water ready between tastings to reset your palate.",
      },
      {
        format: "The 'Worth It or Not' Review",
        duration: "30-45s",
        flow: [
          "0-3s: Hook — hold up one snack, 'Is this S$8 salted egg fish skin worth it?'",
          "3-8s: Show the packaging and price prominently. Mention where to buy it (online/offline).",
          "8-15s: Open the pack — first look at the product. Assess quantity vs price ('this bag is 50% air').",
          "15-25s: First bite — honest reaction. Describe: salted egg flavor intensity, crunch level, aftertaste (the 'jelak' factor — does it get overwhelming after a few bites?).",
          "25-35s: Verdict — thumbs up or thumbs down. Rate 1-10 for flavor, value, and 'will I finish the whole bag?'",
          "35-45s: CTA — 'Worth it or a waste of money? Tell me in the comments. Link in bio if you want to try.'",
        ],
        notes:
          "This format works for individual product reviews and can be a recurring series. The 'jelak factor' (getting sick of the rich flavor quickly) is an important and uniquely local consideration — SG viewers will appreciate you addressing it. Keep the pace snappy; 45 seconds is the sweet spot for snack reviews.",
      },
      {
        format: "The Snack Haul Unboxing",
        duration: "45-75s",
        flow: [
          "0-5s: Hook — pile of Shopee parcels or supermarket bags, 'I spent S$XX on salted egg snacks — here is the haul.'",
          "5-20s: Unbox each item one by one — quick packaging reveal, name, and price on screen. First impression of each based on packaging and description.",
          "20-45s: Top 3 first bites — open the most promising 3 and taste them. Give spontaneous reactions.",
          "45-60s: Surprise winner — which snack unexpectedly impressed you the most.",
          "60-70s: Disappointment — which snack did not live up to expectations and why.",
          "70-75s: CTA — 'Which one should I do a full review of? Comment below. Save this if you love salted egg snacks.'",
        ],
        notes:
          "Haul content taps into the ASMR-like satisfaction of unboxing. Film with good lighting to show the packaging and product texture clearly. The 'surprise winner' is key — it rewards viewers who watch through and creates a memorable moment. Consider doing this as a live stream for even higher engagement, then clipping the best moments for a short-form post.",
      },
    ],
    ctaSuggestions: [
      {
        type: "comment",
        text: '"What is your ultimate salted egg snack? Drop it below — I will try the most liked comment in my next video."',
        context:
          "Generates a flood of suggestions and turns one video into a content series. The 'most liked comment' promise incentivises viewers to not just comment but also like other comments they agree with, boosting overall engagement metrics.",
      },
      {
        type: "click-link",
        text: '"I linked all the snacks from this video in my bio — most are under S$8. Save this for your next Shopee haul."',
        context:
          "Best used in haul or comparison content where you feature multiple products. Mentioning the price anchor ('under S$8') reduces purchase hesitation. The 'save' prompt is important for snack content because purchases are often made during late-night browsing sessions.",
      },
      {
        type: "follow",
        text: '"I try new Singapore snacks every week so you do not waste money on bad ones. Follow for honest food reviews with zero sugar-coating."',
        context:
          "Series branding CTA that positions your content as a filter for the overwhelming snack market. 'Zero sugar-coating' is a playful pun that also communicates honesty. Best at the end of a review where you were critical of a snack.",
      },
    ],
    bestFormatRecs: [
      "Tier List / Ranking — highest engagement and comment activity",
      "Blind Taste Test — strongest watch-through rate due to the reveal at the end",
      "Snack Haul Unboxing — best for showcasing multiple affiliate-linked products at once",
      "Single Product 'Worth It or Not' Review — good for building a recurring, recognisable series",
      "Taste Test With Friends/Family — fun dynamic that drives relatability and shares",
    ],
    growthVsConversion:
      "Snack content is inherently growth-oriented — it is entertaining, shareable, and taps into cultural identity. The conversion path is indirect but powerful: consistent snack content builds your authority as a 'food filter', and over time, your recommendations carry weight. When you do post a product with an affiliate link, your audience trusts your taste and is more likely to purchase. The most effective strategy: maintain a 80/20 split of growth (reviews, rankings, taste tests) to conversion (hauls with links, specific product spotlights). Key insight: snack purchases are often low-consideration impulse buys — viewers who trust your palette will buy a S$5 snack you recommend without overthinking. This makes the conversion cycle fast. Build a reputation for honesty (call out bad snacks as confidently as you praise good ones) and the affiliate revenue will scale naturally.",
    brandCollabAngle:
      "The salted egg snack market in Singapore is dominated by a few big brands (Irvins, Golden Duck) and many smaller players. The big brands have in-house marketing and may be harder to land direct paid deals with, but they DO run TikTok Shop affiliate programs with commission rates of 5-10%. Smaller and newer salted egg brands are actively seeking creator partnerships to build awareness — they are more likely to pay for dedicated review posts (S$100-S$400). A strategic angle: position yourself as a 'snack discovery creator' who helps audiences find underrated brands. This naturally attracts smaller brands looking for exposure. As your content library grows, approach the big brands with your engagement data from snack videos — concrete metrics are more persuasive than follower count. The real monetisation sweet spot is during CNY, Hari Raya, and Christmas when salted egg snacks are purchased in bulk as gifts — brands increase collab budgets during these periods.",
    whatToAvoid: [
      "Saying every snack is good — if every review is positive, none of them mean anything; audiences need to see you dislike some snacks to trust your positive recommendations",
      "Eating with your mouth open or talking while chewing — food content requires attention to presentation; poor eating etiquette will lose viewers within the first 3 seconds",
      "Comparing everything to Irvins without context — yes, Irvins set the standard, but not every snack competes in the same price tier; acknowledge price-value relationship",
      "Reviewing based on one bite — some snacks grow on you over a few bites; give each product a fair tasting (at least 3-4 pieces) before judging",
      "Forgetting to mention where to buy and price — snack content without practical purchase information frustrates viewers who want to buy immediately after watching",
      "Only reviewing expensive/premium snacks — the majority of SG viewers are budget-conscious; include affordable hawker-centre-adjacent options",
      "Using 'too salty' as your only criticism for every snack — it is salted egg; be more specific about what you do or do not like",
    ],
    complianceNotes:
      "Food content in Singapore is regulated by the Singapore Food Agency (SFA). When reviewing packaged snacks, ensure the product has proper SFA labeling (importer information, ingredient list, expiry date). If reviewing homemade or unlicensed products sold through social media, note that home-based food businesses in Singapore must be registered under the SFA's licensing framework. Do not claim that any snack can 'cure' or 'prevent' health conditions — salted egg snacks are indulgent treats, not health foods. When doing giveaways of snack bundles, comply with Singapore's remote gambling regulations — no element of chance or random selection without proper permits (stick to 'comment to enter and I will pick my favourite response'). If tasting products sent by brands, disclose the relationship with #gifted or #sponsored as per ASAS guidelines.",
  },

  {
    id: "prod-004",
    name: "Glass Skin Hydrating Serum Set",
    slug: "glass-skin-hydrating-serum-set",
    category: "skincare",
    audience: ["gen-z", "millennials", "working-adults", "beauty-enthusiasts"],
    contentPotential: 9,
    conversionPotential: 8,
    brandCollabSuitability: 9,
    beginnerFriendly: 6,
    recommendedCreatorNiche: ["skincare", "beauty"],
    recommendedContentFormat: ["routine", "demo", "product-review", "grwm"],
    sgRelevance: 9,
    priceBand: "$$",
    trendStatus: "hot",
    whyPromising:
      "The Korean glass skin trend has evolved from a niche beauty obsession to a mainstream SG skincare goal. Local humidity makes achieving the dewy-but-not-greasy look challenging — products that promise that balance get instant attention. Niacinamide + hyaluronic acid serums dominate Shopee SG skincare charts, and brands are aggressively seeding to micro KOLs. The visual nature of glass skin (the literal shine, plumpness, and glow) creates scroll-stopping before/after content with high save and share rates. Skincare content gets exceptionally high save rates because viewers treat these videos as product research before spending, and the SG skincare community is highly interactive.",
    recommendedPersona:
      "A skincare micro KOL (5k-30k) who documents real skin journeys. Comfortable showing bare skin texture up close. Posts in a mix of educational and personal style. Audience trusts their ingredient knowledge. Ideal posting: 3-4x per week.",
    consumerPainPoints: [
      "Dehydrated skin that looks dull by mid-afternoon despite a full morning routine",
      "Products that feel sticky or heavy in SG humidity, making layering impossible",
      "Confusion over which serum to use: niacinamide, hyaluronic acid, vitamin C — in what order?",
      "Serums that pill under sunscreen or makeup, ruining the entire face for the day",
      "Paying S$40-S$80 for serums that show no visible difference after finishing the bottle",
      "Sensitive skin reactions from trendy ingredients without knowing which one caused it",
    ],
    whyAudienceCare:
      "Every Singaporean who has looked in the mirror at 4pm and seen dull, tired skin knows this pain. The glass skin promise — looking fresh, hydrated, and glowing without heavy makeup — is the dream. Skincare content gets exceptionally high save rates because viewers treat these videos as product research before spending their money. The SG skincare community is also highly interactive: viewers share their own routines, ask specific ingredient questions, and tag friends who have similar skin concerns.",
    contentAngles: [
      {
        label: "The 7-Day Glass Skin Challenge",
        description:
          "Use the serum set every morning and night for 7 days. Document with unfiltered close-ups at the same time each day under the same lighting. Show the Day 1 baseline (dullness, texture, dehydration lines) and the Day 7 result. Include your full routine steps so viewers can replicate.",
        hookExample:
          '"I used this serum combo every day for a week — my skin on Day 7 vs Day 1 shocked me."',
      },
      {
        label: "Glass Skin on a Budget: Drugstore vs Luxury Serums",
        description:
          "Compare a S$15 drugstore niacinamide serum with a S$55 luxury one. Apply one to each side of the face for 2 weeks, documenting progress. At the end: reveal which is which and whether the price difference is justified. Include ingredient list comparison.",
        hookExample:
          '"I put a S$15 serum on one side of my face and a S$55 one on the other for 2 weeks — can you tell which is which?"',
      },
      {
        label: "Serum Layering for SG Weather: What Actually Works",
        description:
          "Demonstrate the correct serum layering order for tropical climate: why you should apply thinner serums first, wait times between layers, and which combinations pill. Test 3 common layering mistakes and show the ugly results (pilling, stickiness, white cast).",
        hookExample:
          '"You are layering your serums in the wrong order — here is why your skincare is pilling in SG weather."',
      },
      {
        label: "The 'No Makeup' Glass Skin GRWM",
        description:
          "Do a full skincare routine using the set, then show yourself going out with zero base makeup — just sunscreen. Film throughout the day to show how your skin holds up. The confidence of going bare-faced is the ultimate product endorsement.",
        hookExample:
          '"I went out with ZERO foundation after using this serum set — here is what my skin looked like at dinner."',
      },
      {
        label: "Glass Skin for Oily/Combo Skin in SG",
        description:
          "Address the biggest glass skin objection: 'It only works for dry skin.' Show how to adapt the routine for Singapore's combo/oily skin types — lighter layers, gel textures, and which products to skip. Include a midday oil check to prove it works in humidity.",
        hookExample:
          '"Glass skin is NOT just for dry skin — here is my oily-skin-friendly version that actually works in SG humidity."',
      },
    ],
    hookLines: [
      '"I stopped using foundation for a week after trying this — here is why."',
      '"Your serums are not absorbing because of this one SG weather mistake."',
      '"The S$25 serum set that gave me better skin than my S$80 one."',
      '"Glass skin is possible in SG humidity — here is my exact routine."',
      '"I asked a dermatologist to rate my skincare routine — her feedback surprised me."',
      '"Why your niacinamide serum is making you break out (and how to fix it)."',
      '"The serum layering order that changed my skin in 2 weeks."',
      '"3 serums you do NOT need if you live in a humid climate."',
      '"My skin before and after 30 days of consistent serum use — no filter."',
      '"The glass skin routine that costs less than S$40 total."',
    ],
    titleDirections: [
      "Glass Skin in SG Humidity | My 7-Day Serum Challenge",
      "Drugstore vs Luxury Serum: 2-Week Side-by-Side Test",
      "Serum Layering Guide for Tropical Weather | SG Edition",
      "No Foundation for a Week — My Skin Transformation",
      "Best Budget Serums for Glass Skin Under S$25",
      "How to Layer Serums Without Pilling | SG Skincare Hack",
      "Oily Skin Glass Skin Routine That Works in Singapore",
      "My Honest Niacinamide Serum Review After 30 Days",
      "Glass Skin on a Budget: Full Routine Under S$50",
      "Korean Glass Skin Trend: Does It Work in SG Weather?",
    ],
    scriptStructures: [
      {
        format: "The 7-Day Transformation Timelapse",
        duration: "45-60s",
        flow: [
          "0-3s: Hook — Day 1 vs Day 7 split screen of bare skin close-up.",
          "3-8s: Day 1 baseline — show skin texture, dullness, concerns in natural light.",
          "8-30s: Daily check-in montage — 2-second clips from each day, consistent angle and lighting.",
          "30-45s: Day 7 reveal — slow pan across face, highlight the differences (texture, glow, hydration lines).",
          "45-55s: Full routine breakdown — exactly what you used, morning and night, on-screen text.",
          "55-60s: CTA — 'Save this routine and try it for 7 days.'",
        ],
        notes:
          "Consistent lighting is everything. Film at the same time of day near the same window. No beauty filter. The side-by-side comparison is the most replayed part — make sure both images are the same exposure and angle.",
      },
      {
        format: "The Ingredient Education Edit",
        duration: "60-90s",
        flow: [
          "0-5s: Hook — 'You are probably using the wrong serum for your skin type.'",
          "5-15s: Quick ingredient explainer — niacinamide for pores, HA for hydration, with on-screen visuals.",
          "15-30s: Product introduction — show each serum, its star ingredient, and texture (macro shot of the gel/liquid).",
          "30-55s: Application demo — correct order, amount (pea-sized), and technique (patting vs rubbing).",
          "55-75s: What NOT to do — show pilling, over-application, and wrong layering order.",
          "75-90s: CTA — 'Follow for more SG skincare tips.'",
        ],
        notes:
          "Use text overlays for ingredient names and percentages. Green screen or clean background helps the educational focus. This format has strong evergreen value — it will get search traffic for months.",
      },
      {
        format: "The Budget vs Luxury Blind Test",
        duration: "60-90s",
        flow: [
          "0-5s: Hook — hold up two unlabelled bottles, 'One costs S$15, one costs S$55. Can you tell?'",
          "5-20s: Apply product A to left side of face, describe texture and absorption.",
          "20-35s: Apply product B to right side of face, same description.",
          "35-55s: Split-screen results after 5 minutes — compare finish, tackiness, glow.",
          "55-75s: Week 2 update — which side looks better after consistent use?",
          "75-85s: Reveal — which is which, and whether the expensive one is worth it.",
          "85-90s: CTA — 'Would you save or splurge? Comment below.'",
        ],
        notes:
          "The reveal is the peak moment — build anticipation. If the cheap one wins, the shock value drives massive sharing. If the expensive one wins, justify the price with specific ingredient or texture differences.",
      },
    ],
    ctaSuggestions: [
      {
        type: "save",
        text: '"Save this routine for your next Guardian/Watsons run — your skin will thank you."',
        context:
          "Use after educational or routine content. The save rate signals to the algorithm that your content has long-term value. SG viewers often save skincare content for in-store shopping reference.",
      },
      {
        type: "comment",
        text: '"What serum are you currently using? Drop it below — I will reply with whether it is worth it."',
        context:
          "Generates high comment volume. The personal reply promise increases engagement. SG skincare community loves sharing and comparing product experiences.",
      },
      {
        type: "click-link",
        text: '"I linked both serums in my bio — one is S$15, the other is S$55. You decide."',
        context:
          "Best after comparison content. Giving viewers the choice (rather than pushing one product) increases trust and click-through rates. Works because SG shoppers are comparison-driven.",
      },
    ],
    bestFormatRecs: [
      "7-Day Transformation Timelapse — highest save and replay rates",
      "Ingredient Education — strongest evergreen search traffic",
      "Budget vs Luxury Blind Test — highest share and comment rates",
      "GRWM No-Makeup Day — best for building creator-audience trust",
      "Routine Breakdown with Timestamps — best for new creator discovery",
    ],
    growthVsConversion:
      "Skincare is a trust-first category. Growth content (education, routines, transformations) must come before conversion content (product spotlights with links). SG viewers will not buy a S$55 serum from a creator they have watched once — they need to see consistent proof over multiple videos. The optimal sequence: post 6-8 growth videos (mix of education and transformation) to build a following that trusts your skin knowledge. Then introduce conversion content with affiliate links. The audience that has watched your skin transform over weeks will convert at 3-5x the rate of new viewers.",
    brandCollabAngle:
      "Skincare is the highest-paying brand collab category in Singapore, with rates of S$500-S$2,000 per dedicated post for micro KOLs. Brands actively seek creators who can demonstrate product efficacy with visible results — the '7-day test' format is particularly valued. When pitching: share your engagement metrics from previous skincare content (especially save rates and average watch time), not just follower count. Local SG skincare brands and K-beauty brands entering the SG market are the most accessible first collaborations. International brands value SG creators as a gateway to the Southeast Asian market.",
    whatToAvoid: [
      "Using beauty filters on skincare before/after — the entire credibility of skincare content rests on showing real skin texture",
      "Claiming a product 'transformed' your skin in 3 days — real skincare results take 2-4 weeks minimum; audiences know this",
      "Reviewing too many products too quickly — you cannot possibly be using 10 new serums in one month; your audience will notice and trust will erode",
      "Skipping ingredient explanations — SG skincare viewers are ingredient-literate; saying 'it feels nice' is not enough",
      "Not patch-testing on camera — if you break out from a product, showing the reaction (with appropriate caution) is valuable content",
      "Recommending products without noting your skin type — what works for dry skin may wreck oily skin in SG humidity",
      "Comparing every serum to the same luxury brand without price context — acknowledge the value proposition at each price tier",
    ],
    complianceNotes:
      "Skincare claims in Singapore are regulated by the Health Sciences Authority (HSA). Do not claim that any cosmetic product 'treats', 'cures', or 'heals' skin conditions — these are therapeutic claims that require product registration as a medical device or therapeutic product. Stick to cosmetic claims: 'makes skin feel hydrated', 'helps skin look brighter', 'improves the appearance of texture'. If a viewer asks about using a product for eczema, acne, or other skin conditions, direct them to consult a dermatologist. Sponsored skincare content must comply with ASAS guidelines — clearly disclose #ad or #sponsored. For affiliate links, disclose the commercial relationship.",
  },
  {
    id: "prod-005",
    name: "Wireless Hair Straightening Comb",
    slug: "wireless-hair-straightening-comb",
    category: "haircare",
    audience: ["gen-z", "millennials", "working-adults"],
    contentPotential: 8,
    conversionPotential: 8,
    brandCollabSuitability: 7,
    beginnerFriendly: 9,
    recommendedCreatorNiche: ["haircare", "beauty", "lifestyle"],
    recommendedContentFormat: ["demo", "product-review", "grwm", "comparison"],
    sgRelevance: 9,
    priceBand: "$$",
    trendStatus: "rising",
    whyPromising:
      "SG humidity is the ultimate enemy of styled hair — frizz appears within minutes of leaving air-conditioned spaces. The wireless straightening comb category has grown 300%+ on TikTok Shop because it solves a specific, daily pain point: the need for quick touch-ups without a full styling session. Unlike traditional straighteners that require setup time, the comb format is intuitive and demonstrates well on camera — the visual of frizzy hair becoming smooth in one pass is inherently satisfying content. The USB-C rechargeable feature and compact size make it a natural for the 'what's in my bag' and 'office desk essentials' content categories that perform well on SG TikTok. Price point (S$25-S$60) is accessible enough for impulse purchase after a single convincing video.",
    recommendedPersona:
      "A haircare or beauty creator with frizz-prone hair in SG climate. Should be comfortable showing 'bad hair day' before shots — the more dramatic the contrast, the better the content. The relatable 'SG girl fighting humidity' persona connects instantly with local audiences.",
    consumerPainPoints: [
      "Hair that is smooth at home but frizzy by the time you reach the MRT station",
      "Morning routine too rushed for full hair styling — need a quick-fix solution",
      "Traditional straighteners that damage hair with repeated use on high heat",
      "Hair that poofs up the moment you step outside into SG humidity after styling",
      "Bulky styling tools that cannot fit in an office bag for post-commute touch-ups",
      "Uncertainty about whether heat-styling tools at lower price points actually work safely",
    ],
    whyAudienceCare:
      "Every Singaporean with styled hair has experienced the frustration of stepping outside and watching their hair expand in real time. This is not a luxury problem — it is a daily battle. The wireless comb format is aspirational because it promises control: the ability to fix your hair anywhere, anytime. Content featuring dramatic frizz-to-smooth transformations in recognisable SG locations (MRT station, outdoor cafe, office bathroom) generates strong emotional engagement because the scenario is so relatable.",
    contentAngles: [
      {
        label: "Morning Commute Frizz Test",
        description:
          "Style hair at home, then film the journey to work — MRT platform, train ride, walk to office. At each stage, show the hair state. When you arrive at the office, use the comb for a 2-minute touch-up and show the before/after. The key: do this on an actual humid Singapore morning.",
        hookExample:
          '"I did my hair before leaving home — this is what it looked like when I reached the office. Then I used THIS."',
      },
      {
        label: "Wireless Comb vs Traditional Straightener: Speed Test",
        description:
          "Time yourself styling half your head with the wireless comb and the other half with a traditional straightener. Compare: time taken, result quality, frizz control after 2 hours outdoors, and heat damage signs over a week. Crown a winner for each category.",
        hookExample:
          '"I timed myself styling each side of my hair with a S$30 comb vs my S$120 straightener — the results surprised me."',
      },
      {
        label: "The 'What's in My Office Bag' Hair Edit",
        description:
          "A lifestyle format: show your office bag and pull out the wireless comb naturally among your other essentials. Explain why it earned a spot — quick touch-ups before meetings, post-gym hair fix, unexpected rain situation. Give it the 'real working woman endorsement' treatment.",
        hookExample:
          '"The one hair tool that earned a permanent spot in my office bag — here is why."',
      },
      {
        label: "3-Day Frizz Challenge: SG Edition",
        description:
          "For 3 consecutive days, use the comb in different scenarios: Day 1 — morning commute touch-up. Day 2 — post-gym refresh. Day 3 — outdoor event all-day hold. Rate the comb on each scenario and give a final verdict on whether it is a worthy investment.",
        hookExample:
          '"I used this hair comb in 3 different SG situations — it failed ONE test badly."',
      },
      {
        label: "Budget Wireless Combs: Which One Is Worth It?",
        description:
          "Compare 3 wireless straightening combs from Shopee SG at different price points: S$15, S$30, S$55. Test heating speed, battery life, frizz control, and build quality. Give clear 'best for...' recommendations so every budget has a winner.",
        hookExample:
          '"I tested the 3 most popular wireless hair combs on Shopee SG — only ONE is worth your money."',
      },
    ],
    hookLines: [
      '"My hair went from this to this in 2 minutes — no plug needed."',
      '"The wireless hair tool that saved my office bathroom emergency."',
      '"I tested this hair comb in 35-degree SG heat — here is what happened after 4 hours."',
      '"Stop bringing your bulky straightener to the office — this is better."',
      '"The S$25 wireless comb that beats my S$150 straightener in humidity."',
      '"How I fix my frizzy hair in 2 minutes before any meeting."',
      '"Your hair is not frizzy — you just do not have this tool yet."',
      '"Wireless hair comb: the best S$30 a Singapore girl can spend."',
      '"I used this comb every day for a month — here is how my hair changed."',
      '"The hair tool every SG working woman needs in her office drawer."',
    ],
    titleDirections: [
      "Wireless Hair Comb vs SG Humidity | Full Day Test",
      "S$25 Hair Tool That Fits in Your Bag | Honest Review",
      "Frizzy to Smooth in 2 Minutes | Wireless Comb Demo",
      "3 Wireless Hair Combs Tested: Best Budget Pick Under S$30",
      "Office Bag Essential: The Hair Tool I Use Before Every Meeting",
      "Wireless Comb vs Traditional Straightener | Speed + Results",
      "Best Hair Tool for SG Weather | No Plug, No Frizz",
      "I Tried the Viral Wireless Hair Comb for a Week | SG Review",
      "The Hair Touch-Up Tool Every Working Woman Needs",
      "Is the Wireless Hair Comb Trend Worth It? | 30-Day Test",
    ],
    scriptStructures: [
      {
        format: "The Before/After Transformation Reel",
        duration: "25-40s",
        flow: [
          "0-3s: Hook — close-up of frizzy, poofy hair with text 'SG humidity wins again'.",
          "3-8s: Pull out the wireless comb, turn it on (show the heat indicator light).",
          "8-20s: Comb through sections — show the transformation in real time. Use a split screen: left = before section, right = after section.",
          "20-30s: Final reveal — full head smooth vs the opening frizzy shot, side by side.",
          "30-35s: Price reveal and where to buy.",
          "35-40s: CTA — 'Link in bio. Your hair deserves this.'",
        ],
        notes:
          "The transformation visual is everything. Good lighting (natural window light) shows the hair texture clearly. No background music during the combing section — the sound of the comb gliding through hair is satisfying ASMR.",
      },
      {
        format: "The Office Bathroom Rescue",
        duration: "30-45s",
        flow: [
          "0-5s: Hook — 'This is my hair after the MRT commute. Meeting in 10 minutes.'",
          "5-15s: Show the product — compact size, USB-C charging. Why it lives in your office bag.",
          "15-25s: Quick touch-up — focus on the fringe/front sections that matter most for face-to-face meetings.",
          "25-35s: After reveal — smooth, professional-looking hair. Show the time elapsed (under 2 min).",
          "35-40s: Mention battery life — 'I charge this once every 2 weeks.'",
          "40-45s: CTA — 'Save this for your next bad hair day at work.'",
        ],
        notes:
          "Office bathroom setting makes this relatable for every SG working woman. Keep the tone 'life hack' not 'product ad'. The specific scenario (meeting in 10 min) creates urgency and makes the product value clear.",
      },
      {
        format: "The Full Day Humidity Stress Test",
        duration: "60-90s",
        flow: [
          "0-5s: Hook — 'I am testing this wireless comb in the worst SG humidity conditions I can find.'",
          "5-15s: Morning — style hair at home with the comb, show results. Check weather app: 34C, 85% humidity.",
          "15-30s: Midday — outdoor lunch at hawker centre. Show hair state before touch-up. Use comb, show after.",
          "30-50s: Late afternoon — post-outdoor-walk check. Another touch-up if needed.",
          "50-70s: Evening — after a full day. Final hair state. How many touch-ups were needed? Battery remaining?",
          "70-85s: Overall rating — rate 1-10 on frizz control, convenience, battery, value for money.",
          "85-90s: CTA — 'Would this survive YOUR typical SG day? Comment below.'",
        ],
        notes:
          "This format demonstrates the product's value in the most challenging conditions. Do NOT film in air-con for this — the whole point is showing it works in heat and humidity. The battery check at the end is a key detail that shows thoroughness.",
      },
    ],
    ctaSuggestions: [
      {
        type: "save",
        text: '"Save this for the next time SG humidity ruins your hair — this comb is a lifesaver."',
        context:
          "Use after transformation content. The save prompt ties the product to a recurring pain point (humidity), making viewers more likely to save and return when they are ready to purchase.",
      },
      {
        type: "click-link",
        text: '"I linked this wireless comb in my bio — it is under S$30 and the best thing in my office bag right now."',
        context:
          "Best used in review or comparison content. Mentioning the price anchor and personal endorsement increases click-through by making the recommendation feel genuine.",
      },
      {
        type: "comment",
        text: '"What is your biggest hair struggle in SG weather? Tell me — I might do a video about solving it."',
        context:
          "Community-building CTA that generates content ideas. Hair issues in SG weather is a topic every local viewer has an opinion on, driving high comment volume.",
      },
    ],
    bestFormatRecs: [
      "Before/After Transformation — most visually compelling and shareable",
      "Office/Commute Rescue Scenario — highest relatability for SG working women",
      "Full Day Humidity Test — strongest trust-builder through thorough testing",
      "Budget Comparison — best for conversion and affiliate link clicks",
      "GRWM + Quick Demo — natural integration that doesn't feel like an ad",
    ],
    growthVsConversion:
      "Hair tools sit at the intersection of high demonstration value (growth) and high purchase intent (conversion). The strategy: lead with growth content showing the transformation in relatable SG scenarios — MRT commutes, office bathrooms, outdoor lunches. These videos build audience because the before/after is satisfying to watch even for viewers not shopping for a hair tool. Once a growth video gains traction (50k+ views), follow up with a conversion-focused comparison video linking specific purchase options. The purchase cycle for hair tools is short — viewers who watch a full transformation video are highly likely to buy within 24 hours if the price is accessible.",
    brandCollabAngle:
      "Wireless hair tool brands (both established names and new DTC brands) are aggressively marketing on TikTok Shop SG. The category has high margins, which means brands can offer competitive commission rates (10-20% per sale through TikTok Shop affiliate). For dedicated brand deals, rate cards range from S$200-S$800 per post for micro KOLs with strong engagement. Brands particularly value creators who can show the tool being used in real local environments (not studio settings). A strong niche: become the 'SG humidity hair expert' who tests every new hair tool launch — this positions you for recurring brand partnerships and makes your recommendations the go-to reference.",
    whatToAvoid: [
      "Filming a hair transformation in an air-conditioned room — the product's value is solving humidity frizz, so you must demonstrate in real conditions",
      "Using heavy filters that smooth the hair artificially — viewers will pause and zoom in to check if the results are real",
      "Not disclosing your hair type and texture — a comb that works for fine straight hair may not work for thick wavy hair",
      "Comparing only on price without testing performance — a S$15 comb that barely heats up is NOT a 'budget winner'",
      "Claiming it 'completely replaces' a traditional straightener without context — be specific about which scenarios each tool is best for",
      "Not checking the product's voltage and safety certifications — wireless heating tools must meet safety standards",
      "Overlooking the noise level — some wireless combs are surprisingly loud and this matters for office use",
    ],
    complianceNotes:
      "Wireless hair tools with heating elements must comply with Enterprise Singapore's Consumer Protection (Safety Requirements) Registration scheme. If the product has a lithium battery, it must meet safety standards for portable electronic devices. For TikTok Shop affiliate promotions, clearly disclose the commercial relationship per ASAS guidelines. When making heat or temperature claims, state the actual temperature range rather than vague terms like 'safe heat level'. If reviewing a product without the SAFETY Mark, note this as a consideration for viewers.",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
