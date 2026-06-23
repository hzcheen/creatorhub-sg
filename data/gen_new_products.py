#!/usr/bin/env python3
"""Generate new product entries (prod-004 to prod-020) to insert into products.ts.

Usage: python3 gen_new_products.py > new_products_insert.ts
The output is TypeScript array items that can be inserted before ]; in products.ts.
"""

output = r'''  {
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
    recommendedContentFormat: ["routine", "before-after", "product-review", "grwm"],
    sgRelevance: 9,
    priceBand: "$$",
    trendStatus: "hot",
    whyPromising:
      "The Korean glass skin trend has evolved from a niche beauty obsession to a mainstream SG skincare goal. Local humidity makes achieving the dewy-but-not-greasy look challenging — products that promise that balance get instant attention. Niacinamide + hyaluronic acid serums dominate Shopee SG skincare charts, and brands are aggressively seeding to micro KOLs. The visual nature of glass skin (the literal shine, plumpness, and glow) creates scroll-stopping before/after content with high save and share rates.",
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
          "Address the biggest glass skin objection: 'It only works for dry skin.' Show how to adapt the routine for Singapore's combo/oily skin types — lighter layers, gel textures, and which products to skip. Include a midday oil check.",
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
      "SG humidity is the ultimate enemy of styled hair — frizz appears within minutes of leaving air-conditioned spaces. The wireless straightening comb category has grown 300%+ on TikTok Shop because it solves a specific, daily pain point: the need for quick touch-ups without a full styling session. Unlike traditional straighteners that require setup time, the comb format is intuitive and demonstrates well on camera — the visual of frizzy hair becoming smooth in one pass is inherently satisfying content. The USB-C rechargeable feature and compact size make it a natural for the 'what's in my bag' and 'office desk essentials' content categories that perform well on SG TikTok.",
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
      "Every Singaporean with styled hair has experienced the frustration of stepping outside and watching their hair expand in real time. This is not a luxury problem — it is a daily battle. The wireless comb format is aspirational because it promises control: the ability to fix your hair anywhere, anytime. Content featuring dramatic frizz-to-smooth transformations in recognisable SG locations (MRT station, outdoor cafe, office bathroom) generates strong emotional engagement because the scenario is so relatable. The product's price point (S$25-S$60) is also accessible enough for impulse purchase after a single convincing video.",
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
          "5-15s: Morning — style hair at home with the comb, show results. Check weather app: 34°C, 85% humidity.",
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
          "Best used in review or comparison content. Mentioning the price anchor and personal endorsement ('best thing in my bag') increases click-through by making the recommendation feel genuine.",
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

print(output)
'''
print(output)
