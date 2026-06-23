import json

# ============================================================
# FILE 1: handbook.ts
# ============================================================
handbook_content = r'''import { HandbookArticle } from "@/types";

export const handbookArticles: HandbookArticle[] = [
  // ─── 1. Product Review / Conversion / Beauty / New-Creator ───
  {
    id: "hb-01",
    slug: "product-review-conversion-beauty",
    title: "The Singapore Creator's Guide to Product Review Content That Converts",
    excerpt:
      "Master the art of product review videos that don't just get views — they get Singapore shoppers clicking 'Buy Now' on Shopee and TikTok Shop. Built for new beauty creators.",
    contentGoal: "conversion",
    contentType: "product-review",
    niche: "beauty",
    creatorLevel: "new-creator",
    funnelStage: "conversion",
    readTime: 8,
    sections: [
      {
        heading: "What Product Review Content Actually Is on TikTok",
        body: "A product review video on TikTok is not a spec-sheet read-aloud. It is a structured demonstration of whether a product delivers on its claims, shot from the perspective of your audience's life in Singapore. The best reviews answer three unspoken questions: Does this work in 35-degree heat and 85% humidity? Is it worth the money versus the alternatives at Guardian or Watsons? And would I repurchase it with my own dollars? Anything less than answering these is just an unboxing with extra steps. For conversion-focused reviews, every second needs to build toward the purchase decision — you are guiding someone from 'that looks interesting' to 'add to cart.' Unlike first impression content, a product review requires actual usage over time. Viewers in Singapore are especially attuned to whether a creator has genuinely used a product because they know what one day of wear looks like versus one week. The gold standard for beauty reviews in SG is the multi-day wear test filmed across different conditions: office aircon, outdoor lunch queue, and the MRT ride home.",
        tips: [
          "Always open with the product in-hand and the price stated clearly — SG audiences need price context immediately to determine relevance",
          "Test the product across multiple days and conditions, not just one try-on. SG audiences smell inauthenticity when you film five reviews in one sitting with the same lighting",
          "Frame your review around a specific use case: 'I wore this lip tint through a full 9-to-6 office day in the CBD, including lunch at Maxwell Food Centre'",
        ],
      },
      {
        heading: "When Product Review Content Is Your Best Bet",
        body: "Product review content shines brightest when you are targeting bottom-of-funnel audiences — people who already know the category but need conviction on a specific product. In Singapore, this means reaching viewers who have searched for '{product} review Singapore' or who have been served related shoppable content. The format works especially well during shopping events like 6.6, 9.9, and 11.11 when purchase intent is already sky-high. If your niche is beauty, product reviews should make up 30–40% of your conversion content mix because these categories require demonstrated efficacy. Avoid reviewing super-saturated products like 'another cleansing oil' unless you have a genuinely novel angle, such as comparing budget Shopee versions to department store brands. Time your reviews to land 3–5 days before major sales events when audiences are in active research mode. For new creators specifically, focus on products under S$30 — the conversion barrier is lower and impulse purchases drive your early affiliate commissions while building your review portfolio.",
        tips: [
          "Time your reviews to land 3–5 days before major sales events when audiences are in research mode and actively searching for validation",
          "For new products that just dropped on Shopee, a same-week review can capture the early-search traffic wave and establish you as a go-to reviewer",
          "If you are below 1K followers, focus on products under S$30 — the conversion barrier is lower and impulse purchases drive your early affiliate revenue",
        ],
      },
      {
        heading: "Why Product Reviews Work on TikTok (The Psychology)",
        body: "Product reviews tap into social proof and risk reduction — the two strongest drivers of online purchase behaviour. When a Singapore consumer watches you apply, wear, sweat through, and reapply a foundation, you are removing the fear of 'what if this looks terrible after the MRT rush hour?' The format also builds parasocial trust: viewers believe you would not steer them wrong because you showed receipts — literally, in some cases, with before-and-after footage. TikTok's algorithm rewards completion rate, and well-structured reviews create a natural 'before, during, after' arc that keeps viewers watching through to the CTA. For conversion specifically, reviews convert 3x better than generic product showcases because the audience has already self-selected as interested in that category. The Singapore audience has an additional layer of scepticism — they have been burned by reviews that test products in air-conditioned studios rather than real tropical conditions. When you show yourself reapplying powder at a hawker centre at 2pm, you are addressing the exact concern that prevents purchase.",
        tips: [
          "Mention a specific flaw or limitation — perfect reviews feel fake, and one honest caveat doubles your credibility with the discerning SG audience",
          "Show the product packaging and texture up close with natural window light; tactile cues in video trigger the brain's desire to own the object",
          "Use the 'Would I buy this again?' moment at the end as an earned trust signal. If the answer is yes, explain what would make you repurchase. If no, explain why honestly",
        ],
      },
      {
        heading: "Hook Styles That Stop the Scroll in Singapore",
        body: "Your first 1.5 seconds determine whether this video hits 500 views or 50,000. For Singapore audiences, hooks that reference local context outperform generic hooks by 3–5x. Try: 'I tested this S$12 lipstick against one that costs S$65 — in Singapore humidity' or 'This is the foundation I wore through a wedding dinner at Orchard Hotel and it still looked good at 2am.' Price comparisons work exceptionally well because SG shoppers are intensely value-conscious. Pattern-interrupt hooks also perform: start mid-application without introduction, let the visual pull viewers in, then explain what is happening. Avoid the 'Hey guys, welcome back to my channel' opening — by the time you finish that sentence, 40% of viewers have already scrolled past. The strongest hooks in 2026 combine a bold claim, a specific price point, and a local-context reference in a single sentence. For beauty newbies, the 'I was shocked' emotional hook lowers the expertise barrier — you do not need to be a makeup artist, you just need to be genuinely surprised by a result.",
        tips: [
          "Lead with the strongest claim: 'This cushion foundation survived a run at East Coast Park' hooks harder than 'Today I'm reviewing a new cushion foundation'",
          "Use number-based hooks for comparison reviews: '3 reasons this S$8 brow pencil beats the S$45 one at Sephora'",
          "Question hooks that mirror the viewer's internal objection work well: 'Does a cheap sunscreen actually protect you under SG sun? I tested it'",
        ],
      },
      {
        heading: "The 4-Part Structure for a Conversion-Focused Product Review",
        body: "Part 1 (0–5s): Hook with the product and the claim. Show the product clearly, state the price, and make your boldest assertion. The product should be visibly in use during this hook — not just held up. Part 2 (5–25s): The test. Apply the product on camera in real time, showing texture, blend, and initial result. Do not cut away for B-roll here — the continuous application shot is your credibility footage. Part 3 (25–45s): The wear test or live check. Show the product after several hours. If it's a colour cosmetic, show it under natural light, office fluorescent, and phone flash. If it's skincare, show before-and-after across a week. The mid-day check-in is where most beauty reviews fail — creators skip it because it requires planning, but it is the highest-trust segment. Part 4 (45–60s): Verdict and CTA. Give your honest rating out of 10, state who this product is for and who should skip it, then deliver a direct CTA: 'Link in my Shopee affiliate below' or 'Save this for your next Watsons run.'",
        tips: [
          "Keep each part visually distinct by changing background, lighting, or framing between segments — this creates natural chapter markers that boost retention",
          "For longer-wear products like skincare, compress the timeline with on-screen day counters rather than a separate video per day",
          "End with a visual reminder — flash the product and price on screen during your CTA to reinforce the decision trigger at the moment of highest purchase intent",
        ],
      },
      {
        heading: "CTA Suggestions That Actually Convert in Singapore",
        body: "Singapore audiences respond to CTAs that feel like helpful advice rather than sales pitches. 'I have linked this below for you — no pressure, just if you were already planning to buy it' converts better than 'Swipe up now!' because it respects the viewer's autonomy while reducing their search friction. For TikTok Shop specifically, phrases like 'It is also available on the Yellow Basket' or 'You can grab it at the link in my bio, they restocked this week' create urgency without aggression. Pin your affiliate link as a comment and verbally reference it: 'I will pin the link in the comments so you do not have to go searching.' Multi-platform CTAs work well: 'You can get this on Shopee, Lazada, or at your neighbourhood Guardian — whichever is most convenient for you.' The 'save for later' CTA outperforms direct-link CTAs by 2x for beauty products because purchase decisions in this category are rarely instant. When you ask viewers to save, you are converting them into future buyers while boosting the save metric that TikTok's algorithm weights heavily.",
        tips: [
          "Use 'Save this video for your next shopping trip' as an engagement CTA that also signals purchase intent to the algorithm",
          "For TikTok Shop, verbally mention the Yellow Basket twice — once mid-video and once at the end — for best conversion rates",
          "Avoid hard-sell language like 'You NEED this' — SG audiences find it cringey and it triggers immediate scepticism and scroll behaviour",
        ],
      },
      {
        heading: "Common Mistakes Singapore New Creators Make",
        body: "Mistake one: reviewing too many products in one video. A 60-second video covering five lipsticks means each product gets twelve rushed seconds — viewers retain nothing and convert on nothing. Pick one hero product and go deep. Mistake two: perfect studio lighting that hides the product's actual performance. Singapore viewers specifically seek out reviews shot in natural, unflattering light because they want to know how things look in real life, not in a ring-light setup. Mistake three: forgetting to mention where to buy it locally. A beautiful review that ends with 'link in bio' but the link is a US retailer that does not ship to Singapore frustrates your audience and permanently damages your recommendation credibility. Mistake four: neglecting to disclose affiliate relationships. Under Singapore's advertising guidelines and the Consumer Protection (Fair Trading) Act, paid partnerships and affiliate links must be clearly disclosed — '#ad' or '#sponsored' upfront keeps you compliant and maintains audience trust. Mistake five: reviewing only premium products. Singapore's beauty audience spans all budgets and a mix of S$8 Shopee finds and S$80 Sephora splurges builds a broader, more loyal following.",
        tips: [
          "Film at least 30% of your review in natural HDB corridor or window light — it is the lighting condition most SG viewers actually live in and judge products by",
          "Check Shopee, Lazada, and physical stores for current stock before filming; nothing tanks conversion harder than a sold-out link in your bio",
          "Put your disclosure in the first 3 seconds — transparency upfront builds trust, burying it at the end breeds suspicion. Use '#ad' or '#gifted' prominently",
        ],
      },
    ],
  },
];

