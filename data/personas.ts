import type { CreatorPersona } from "@/types";

export const personas: CreatorPersona[] = [
  {
    id: "persona-sg-beauty-micro",
    name: "SG Beauty Micro Creator",
    niche: "beauty",
    followerRange: "5K-20K",
    audienceType: "SG women aged 18-28 who follow beauty trends but want honest reviews before committing to purchases; they watch TikTok during their MRT commute and trust micro-creators more than mega-influencers for product recommendations",
    bestProductCategories: ["beauty", "skincare", "haircare", "fashion"],
    contentStyle: "Comfortable on camera with a warm, girlfriend-to-girlfriend tone. Mixes English with natural Singlish expressions and occasional Mandarin or Malay phrases that reflect SG's multilingual reality. Films in relatable locations — HDB bedroom vanity, bathroom with ring light, or sitting cross-legged on the floor. Her signature is quick cuts with on-screen text overlays listing product names and prices in SGD. Unafraid to show bare skin, messy hair, or makeup fails because imperfection is part of her authenticity.",
    strengths: [
      "Comfortable showing bare skin and makeup-free face, building instant trust with skincare and beauty audiences",
      "Naturally bilingual content that resonates with both English-speaking and Chinese-speaking SG viewers",
      "Strong understanding of how products perform in tropical humidity — a critical differentiator from international beauty creators",
      "Consistent posting cadence (3-4x per week) that keeps her in the algorithm's favour",
      "Genuine enthusiasm for product discovery that translates into engaging, rewatchable content"
    ],
    challenges: [
      "Struggles to balance sponsored content with organic reviews — her audience is highly sensitive to authenticity and can detect forced brand integrations",
      "Limited budget for purchasing products to review, relying heavily on PR packages and brand seeding which can limit the breadth of content",
      "Finds it difficult to break out of the beauty niche algorithm bubble to reach broader lifestyle audiences",
      "Comparison anxiety from seeing larger creators with professional equipment while she films primarily on her phone",
      "Navigating SG's strict advertising guidelines (ASAS) around beauty claims and sponsored content disclosure"
    ],
    recommendedFormats: ["product-review", "grwm", "routine", "first-impression", "tutorial", "comparison"]
  },
  {
    id: "persona-sg-lifestyle-affiliate",
    name: "SG Lifestyle Affiliate Creator",
    niche: "lifestyle",
    followerRange: "1K-10K",
    audienceType: "SG working adults aged 25-40 who want practical product recommendations for their home, wellness routine, and daily life; they value efficiency and are willing to spend on quality products when they see proven value, often researching on TikTok before purchasing on Shopee or Lazada",
    bestProductCategories: ["home", "wellness", "fashion", "food", "travel"],
    contentStyle: "Practical and warm without being overly polished. She creates content around her real schedule — filming during lunch breaks, after work, or on weekend afternoons between errands. Her content feels like advice from a knowledgeable colleague rather than a distant influencer. Products are shown in use in her actual lived spaces: her kitchen counter with its dish rack visible, her living room with the baby's play mat in frame, her office desk with the actual office mess. She prices everything in SGD and always mentions where to buy locally. Her tone is reassuring and never pushy — she positions herself as someone who has done the research so you don't have to.",
    strengths: [
      "Deep understanding of the SG consumer's value calculation — she knows when to splurge and when to save",
      "Strong Shopee and Lazada affiliate strategy that generates consistent passive income without aggressive selling",
      "Authentic 'real home, real life' aesthetic that contrasts with the overly curated feeds of full-time creators",
      "Excellent at finding and demonstrating practical, space-saving solutions that resonate with HDB-dwelling SG audiences",
      "Ability to create content efficiently around a full-time work schedule, proving consistency without burnout"
    ],
    challenges: [
      "Limited filming time due to full-time job — can only shoot during evenings, weekends, and public holidays",
      "Difficulty scaling content volume to meet the posting frequency required for faster TikTok growth",
      "Managing the mental load of a full-time career, content creation, and personal life without burning out",
      "Smaller living space makes it hard to film home content without revealing too much of her personal environment",
      "Imposter syndrome when comparing herself to full-time creators who treat content as their primary career"
    ],
    recommendedFormats: ["product-review", "demo", "problem-solution", "routine", "listicle", "comparison"]
  },
  {
    id: "persona-sg-food-cafe",
    name: "SG Food & Cafe Content Creator",
    niche: "food",
    followerRange: "5K-50K",
    audienceType: "SG Gen Z and young millennials aged 18-30 who are always looking for the next cafe, restaurant, or food trend to try; they make dining decisions based on TikTok and Instagram, love 'aesthetic' food content, and use phrases like 'worth it or not' as their decision-making framework",
    bestProductCategories: ["food", "travel", "home", "wellness"],
    contentStyle: "High energy, fast-paced, and unapologetically opinionated. Opens every video with an attention-grabbing statement — she knows the first 1.5 seconds determine whether someone scrolls past. Films in natural light whenever possible, using the SG sun to make food look vibrant. Her 'worth it or not' verdicts are delivered with conviction — no hedging, no 'it depends,' just a clear yes or no. She moves through spaces quickly, giving viewers a fast tour of the cafe, the menu, the food, and the verdict. Her editing style is tight with heavy use of trending sounds, text overlays for key information, and quick zoom transitions that match the beat of her background music. She codes price range with simple symbols (one, two, or three dollar signs) that her audience instantly understands.",
    strengths: [
      "Infectious energy that translates into high watch time and strong engagement rates",
      "Able to make even a simple hawker centre meal feel like an exciting discovery worth sharing",
      "Quick, decisive content style that aligns perfectly with short-form video consumption patterns on TikTok",
      "Strong understanding of trending sounds and editing techniques that boost algorithmic performance",
      "Natural ability to build FOMO (fear of missing out) that drives followers to visit featured spots within days"
    ],
    challenges: [
      "Pressure to constantly discover and post about new places before they go viral — leading to content fatigue",
      "Financial strain from frequent cafe and restaurant visits, especially when content doesn't generate enough affiliate or sponsorship income to cover costs",
      "Difficulty transitioning from 'trend spotter' content to long-term brand partnerships that require a more consistent personal brand identity",
      "Managing audience expectations when she gives a negative review — local businesses sometimes push back publicly",
      "Struggling to create content variety beyond the 'visit, film, rate' loop, risking audience fatigue with repetitive formats"
    ],
    recommendedFormats: ["first-impression", "comparison", "listicle", "day-in-the-life", "storytime", "unboxing"]
  },
  {
    id: "persona-sg-working-adult-reviewer",
    name: "SG Working Adult Practical Reviewer",
    niche: "home",
    followerRange: "1K-15K",
    audienceType: "SG working adults aged 28-45 who are managing a household, a career, and possibly young children; they value products that solve real problems, save time, and offer durability — they watch reviews to make informed purchasing decisions, not for entertainment alone",
    bestProductCategories: ["home", "gadgets", "wellness", "baby-family", "food"],
    contentStyle: "Straightforward, detailed, and deeply practical. Every review follows a clear structure: problem, product, test, verdict. He speaks in a calm, measured tone that signals competence rather than hype. His content is filmed in his actual home — a resale HDB with its original floor tiles, his home office corner with cable management solutions visible, his kitchen where he actually cooks. He uses measuring tape, timers, and side-by-side footage to provide concrete evidence for his claims. His audience trusts him because he never uses the word 'game-changer' and always acknowledges when a product has limitations. He represents the pragmatic Singapore consumer — willing to invest in quality, but only after thorough validation.",
    strengths: [
      "Methodical testing approach that produces credible, defensible product reviews with lasting relevance beyond the algorithm's 24-hour cycle",
      "Relatable 'regular person' perspective that resonates with SG consumers tired of influencer hyperbole",
      "Strong problem-solution content framing that directly addresses pain points his peer audience experiences",
      "Earns exceptionally high save rates because viewers use his reviews as permanent purchase-decision references",
      "Ability to articulate technical product details (battery life, wattage, material composition) in plain, understandable language"
    ],
    challenges: [
      "Slower content production cycle — proper testing takes days or weeks, making it hard to ride trend waves",
      "Lower viral potential because his content format (comprehensive, reasoned) is less shareable than hot-take or reaction-style content",
      "Difficulty landing brand sponsorships because his honest approach naturally produces mixed reviews, which some brands perceive as risky",
      "Smaller niche appeal — his content serves a specific, practical-minded audience rather than the mass entertainment audience",
      "Balancing depth with brevity — the TikTok format rewards conciseness, but his credibility comes from thoroughness"
    ],
    recommendedFormats: ["product-review", "problem-solution", "comparison", "demo", "tutorial", "behind-the-scenes"]
  }
];
