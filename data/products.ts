import type { Product } from "@/types";

export const products: Product[] = [
  {
    id: "prod-001",
    name: "Soundcore Liberty 4 NC|||Soundcore Liberty 4 NC 降噪耳机",
    slug: "soundcore-liberty-4-nc",
    category: "gadgets",
    audience: ["gen-z", "millennials", "working-adults", "students"],
    contentPotential: 9,
    conversionPotential: 9,
    brandCollabSuitability: 8,
    beginnerFriendly: 8,
    recommendedCreatorNiche: ["gadgets", "lifestyle"],
    recommendedContentFormat: ["product-review", "comparison", "grwm", "demo"],
    sgRelevance: 10,
    priceBand: "$$$",
    trendStatus: "hot",
    whyPromising:
      "Noise-cancelling earbuds are one of the fastest-growing categories on TikTok Shop SG. The Liberty 4 NC hits the sweet spot: premium ANC at a mid-range price (S$129-S$159), making it the perfect 'worth it or not' product for SG commuters who spend 1-2 hours daily on MRT/buses. The visual demo potential is strong — ANC on/off comparison creates instantly satisfying content. Anker's brand recognition in SG is high, and the Soundcore line has strong affiliate commission rates (8-15%). The product appeals across demographics: students wanting focus for studying, working adults for commute, fitness enthusiasts for gym sessions.|||降噪耳机是 TikTok Shop SG 增长最快的品类之一。Liberty 4 NC 精准卡位：中端价格（S$129-S$159）享受高端 ANC 降噪，成为每天花 1-2 小时通勤的新加坡人最爱的「值不值」评测对象。ANC 开关对比的视觉冲击力极强，天然适合短视频。Anker 品牌在新加坡认知度很高，Soundcore 系列的佣金率在 8-15%。产品覆盖人群广：学生自习、上班族通勤、健身达人训练都用得到。",
    recommendedPersona:
      "A tech-savvy micro KOL (5k-30k) in Singapore who reviews gadgets with an honest, practical tone. Comfortable filming in real SG locations — MRT cabins, bus stops, office desks, gym. Speaks a natural mix of English and Singlish. Known for 'real-world test' content. Ideal posting frequency: 3-4x per week.|||新加坡科技类微型 KOL（5k-30k），以诚实、务实的风格评测数码产品。习惯在真实新加坡场景拍摄——MRT 车厢、巴士站、办公室、健身房。自然使用中英混合表达。以「真实场景实测」内容见长。建议发布频率：每周 3-4 次。",
    consumerPainPoints: [
      "Noisy MRT commute making it impossible to enjoy podcasts or music|||MRT 通勤噪音太大，根本无法听播客或音乐",
      "Expensive flagship earbuds (S$300+) that don't feel worth it for everyday use|||旗舰耳机 S$300+ 太贵，日常用感觉不值",
      "Cheap earbuds with disappointing ANC that barely reduces MRT rumble|||便宜耳机 ANC 效果差，MRT 低频噪音根本降不住",
      "Earbuds falling out during workouts or running for the bus|||运动或赶巴士时耳机老是掉",
      "Battery anxiety during long commutes or full-day use|||长时间通勤或全天使用时的电量焦虑",
      "Decision paralysis: overwhelmed by too many ANC earbud options on Shopee|||Shopee 上 ANC 耳机太多，选择困难症犯了",
    ],
    whyAudienceCare:
      "Every Singaporean commuter has experienced the MRT noise struggle — the screeching tracks, the crowded cabin chatter, the station announcements blaring. A pair of ANC earbuds that actually work in these conditions isn't a luxury, it's a daily quality-of-life upgrade. Content showing the dramatic before/after of noise cancellation in a real MRT setting generates massive engagement because the pain point is universal. The product sits in the 'aspirational but achievable' price band — expensive enough to want a thorough review before buying, affordable enough to impulse-buy after a convincing video.|||每个新加坡通勤族都经历过 MRT 噪音的折磨——轨道尖啸、拥挤车厢的嘈杂、站台广播。一对在这些环境下真正有效的降噪耳机不是奢侈品，而是每天的生活质量升级。在真实 MRT 场景展示降噪前后对比的内容能产生巨大互动，因为这个痛点人人都有。产品定价在「有点贵但买得起」区间——贵到想先看评测再买，又便宜到看完一条视频就可以冲动下单。",
    contentAngles: [
      {
        label: "MRT ANC Challenge|||MRT 降噪挑战",
        description:
          "Take the Liberty 4 NC on a real SG MRT commute: board at a noisy station, toggle ANC on/off on camera to show the dramatic difference, test transparency mode for station announcements. Compare noise levels at different MRT scenarios — inside the train, on the platform, walking through the interchange. The key is filming the actual audio experience.|||戴着 Liberty 4 NC 进行一次真实的 MRT 通勤实测：在嘈杂的站台上车，镜头前切换 ANC 开关展示巨大差异，测试通透模式听站台广播。对比不同 MRT 场景——车厢内、站台上、换乘通道。关键是录下真实的音频体验。",
        hookExample:
          '"I tested these noise-cancelling earbuds on the noisiest MRT line in Singapore — the results shocked me.|||我在新加坡最吵的 MRT 线路上测试了这副降噪耳机——结果惊到我了。"',
        shots: [
          { label: "MRT platform noise baseline", description: "Show decibel meter on phone at MRT platform before putting earbuds in — establish how loud it is" },
          { label: "ANC on/off toggle", description: "Split audio: half screen raw MRT noise, half screen ANC on silence — the most viral moment" },
          { label: "Transparency mode test", description: "Switch to transparency mode when station announcement plays — prove you can still hear important audio" },
          { label: "Call quality test", description: "Make a call on the MRT platform — show how the other person hears you with ANC microphone" },
        ],
        hashtags: ["#SoundcoreSG", "#Liberty4NC", "#ANCTest", "#SGTikTok", "#CommuteEssentials"],
        tips: ["Film during peak hour (8-9am or 6-7pm) for maximum noise and relatability", "Use a decibel meter app on screen for objective proof — SG viewers love data"],
        warnings: ["⚠ Don't film in an empty MRT cabin — the noise and crowd ARE the content", "⚠ Test with multiple audio types: podcast, music, calls — not just music"],
      },
      {
        label: "Budget ANC King vs Flagship|||平价降噪王 vs 旗舰",
        description:
          "Compare the Liberty 4 NC (S$129) against a flagship competitor (AirPods Pro S$359 or Sony WF-1000XM5 S$399). Test ANC strength, sound quality, comfort, and call quality side by side. Use a decibel meter for objective ANC comparison. The big question: is the 3x price difference worth it for the average SG user?|||把 Liberty 4 NC（S$129）跟旗舰竞品（AirPods Pro S$359 或 Sony WF-1000XM5 S$399）做对比。测试降噪强度、音质、舒适度和通话质量。用分贝仪做客观 ANC 对比。核心问题：对普通新加坡用户来说，3 倍差价值不值得？",
        hookExample:
          '"S$129 vs S$359 earbuds — I tested both on the MRT and the cheaper one won in ONE category.|||S$129 vs S$359 的耳机——我在 MRT 上同时测试，便宜的那副在一个项目上赢了。"',
        shots: [
          { label: "Price reveal side by side", description: "Both products on screen with SGD prices — immediate context" },
          { label: "ANC blind test", description: "Wear one in each ear on MRT, describe which side blocks more noise without knowing which is which" },
          { label: "Comfort marathon", description: "Wear each for 3+ hours, report on fatigue — critical for SG commuters" },
        ],
        hashtags: ["#SoundcoreSG", "#BudgetVsFlagship", "#ANCBattle", "#SGTikTok", "#WorthItOrNot"],
        tips: ["Use the same song/podcast for both tests — variables kill credibility", "Mention the HearID feature — personalised sound is a unique Soundcore advantage"],
        warnings: ["⚠ Don't just compare specs — real-world experience matters more to SG viewers", "⚠ Be honest if the flagship is genuinely better in some areas — credibility is everything"],
      },
      {
        label: "Gym & Sweat Test|||健身出汗实测",
        description:
          "Test the Liberty 4 NC during a full SG gym session: weightlifting, treadmill running, HIIT class. Test stability (do they fall out?), sweat resistance (IPX4 rating), and how ANC performs with gym background music blasting. SG gyms and fitness studios are everywhere — this is a massive content niche.|||在完整的新加坡健身训练中测试 Liberty 4 NC：举铁、跑步机、HIIT 团课。测试稳定性（会不会掉？）、防水汗（IPX4 等级）、以及在健身房背景音乐轰炸下 ANC 的表现。新加坡健身房和瑜伽馆遍地开花，这是巨大的内容赛道。",
        hookExample:
          '"I wore these earbuds through a full SG gym session — burpees, treadmill, weights. Here\'s how many times they fell out.|||我戴着这副耳机完成了一整节新加坡健身课——波比跳、跑步机、举铁。一共掉了多少次，看视频。"',
        shots: [
          { label: "Pre-workout fit check", description: "Show the earbuds in ear, shake head vigorously on camera — prove initial stability" },
          { label: "Treadmill sprint test", description: "Filming while running at 12km/h — check if earbuds shift or loosen" },
          { label: "Burpee/HIIT test", description: "High-intensity movements — the ultimate stability challenge" },
          { label: "Post-workout sweat check", description: "Show earbuds after session, wipe down, confirm they still work perfectly" },
        ],
        hashtags: ["#SoundcoreSG", "#GymEssentials", "#SGFitness", "#WorkoutGear", "#SGTikTok"],
        tips: ["Use the ear tip fit test in Soundcore App before filming — proper fit = better stability content", "Film at an actual SG gym (ActiveSG, Anytime Fitness) for local relevance"],
        warnings: ["⚠ IPX4 is splash-proof, not waterproof — clarify this if users ask about shower use"],
      },
      {
        label: "Study & Focus Mode|||自习专注模式",
        description:
          "For the massive SG student audience: demonstrate how ANC transforms a noisy environment (home with family, cafe, library, dorm) into a focus zone. Show the dramatic difference between ANC off and on during study sessions. Include the Soundcore App's focus modes and custom EQ features. SG students are huge earbud buyers — especially during back-to-school and exam seasons.|||面向庞大的新加坡学生群体：展示 ANC 如何把嘈杂环境（家里、咖啡店、图书馆、宿舍）变成专注空间。展示自习时 ANC 开关的巨大差异。提到 Soundcore App 的专注模式和自定义 EQ。新加坡学生是耳机消费大户——开学季和考试季尤其明显。",
        hookExample:
          '"I studied at a noisy SG cafe with these — the ANC is so good I forgot where I was.|||我在新加坡一间嘈杂的咖啡馆戴着这副耳机学习——降噪效果好到我忘了自己在哪。"',
        shots: [
          { label: "Noisy environment baseline", description: "Show the cafe/library scene with visible crowd noise — establish the challenge" },
          { label: "ANC on transformation", description: "Switch ANC on and show the visual calm/relief on face — powerful emotional moment" },
          { label: "Study session timelapse", description: "Timelapse of 2-hour focused study with earbuds in — proves comfort for long wear" },
        ],
        hashtags: ["#SoundcoreSG", "#StudyWithMe", "#SGStudents", "#FocusMode", "#SGTikTok"],
        tips: ["Target exam periods (Oct-Nov, Apr-May) for maximum search traffic", "Include battery life update after study session — students care about all-day battery"],
        warnings: ["⚠ Don't claim ANC 'improves grades' — frame it as 'helps create a focused environment'"],
      },
      {
        label: "What's in My Bag: SG Commuter Edit|||翻包记：新加坡通勤版",
        description:
          "A lifestyle format: show a typical SG work/study bag and feature the Liberty 4 NC as a daily essential. Weave in the compact case size, wireless charging convenience, and how it fits into the daily SG routine. This format performs exceptionally well on SG TikTok as viewers love seeing what others carry daily.|||生活方式类内容：展示典型的新加坡通勤/学习包包，把 Liberty 4 NC 作为每日必备单品。自然地融入紧凑的充电盒尺寸、无线充电便利性、以及它如何融入新加坡人的日常生活。这种格式在 SG TikTok 表现极佳，观众喜欢看别人的包里有什么。",
        hookExample:
          '"My everyday bag as an SG office worker — and the one gadget I never leave without.|||新加坡上班族的日常包包——和那件我从不离身的数码单品。"',
        shots: [
          { label: "Bag flat lay", description: "All items laid out aesthetically — earbuds case prominently featured" },
          { label: "Case size comparison", description: "Compare Liberty 4 NC case size to AirPods case, wallet, keychain — show pocketability" },
          { label: "On-the-go transition", description: "Montage: take earbuds out of bag → put on → walk out → ANC on → peaceful commute" },
        ],
        hashtags: ["#SoundcoreSG", "#WhatsInMyBag", "#SGLifestyle", "#CommuteEssentials", "#SGTikTok"],
        tips: ["This is a SOFT-SELL format — the product appears naturally, not as a feature demo", "Tag @soundcore and @anker_official for potential brand repost"],
        warnings: ["⚠ Keep the bag contents realistic — overly curated bags lose SG audience trust"],
      },
    ],
    hookLines: [
      '"I tested the most popular ANC earbuds under S$150 on the noisiest MRT line.|||我在最吵的 MRT 线测试了 S$150 以内最火的降噪耳机。"',
      '"S$129 earbuds that cancel noise better than my S$350 ones — not sponsored, just honest.|||S$129 的降噪耳机比我 S$350 的还强——不是广告，纯真实体验。"',
      '"The earbuds I recommend to every SG commuter who asks me what to buy.|||每个新加坡通勤族问我买什么耳机，我都推荐这副。"',
      '"I wore these for 8 hours straight on a flight + MRT — my ears did NOT hurt.|||我连续戴了 8 小时（飞机+MRT）——耳朵居然不疼。"',
      '"The ANC on these S$129 earbuds vs a screaming baby on the MRT — who wins?|||S$129 耳机 ANC vs MRT 上尖叫的宝宝——谁赢？"',
      '"Soundcore Liberty 4 NC: the one gadget that made my SG commute bearable.|||Soundcore Liberty 4 NC：让我的新加坡通勤不再痛苦的数码好物。"',
      '"Stop buying earbuds on Shopee before watching this ANC comparison.|||先别在 Shopee 下单耳机，看完这条 ANC 对比再说。"',
      '"3 months with these earbuds — what I love and what I don\'t after daily SG use.|||用了 3 个月的深度体验——每天在新加坡使用后的爱和吐槽。"',
      '"The best S$150 you can spend if you take MRT every day in Singapore.|||如果你每天在新加坡坐 MRT，这是你花得最值的 S$150。"',
      '"I asked 20 SG friends to try these — 17 said they would buy them over AirPods.|||我让 20 个新加坡朋友试了这副——17 个说宁愿买它而不是 AirPods。"',
    ],
    titleDirections: [
      "Soundcore Liberty 4 NC Review: The Best ANC Under S$150 in SG?|||Soundcore Liberty 4 NC 评测：SG S$150 以内最强降噪？",
      "S$129 vs S$359 ANC Earbuds: MRT Noise Test|||S$129 vs S$359 降噪耳机：MRT 噪音实测",
      "Liberty 4 NC Gym Test: Do They Stay In?|||Liberty 4 NC 健身房实测：会不会掉？",
      "Budget ANC King: Soundcore Liberty 4 NC Honest Review|||平价降噪之王：Soundcore Liberty 4 NC 真实评测",
      "Best Earbuds for SG Commuters — 3 Months Later|||新加坡通勤族最佳耳机——使用 3 个月后",
      "ANC On vs Off in Singapore MRT: Liberty 4 NC|||新加坡 MRT 降噪开关对比：Liberty 4 NC",
      "Soundcore Liberty 4 NC vs AirPods Pro: Worth the S$230 savings?|||Soundcore Liberty 4 NC vs AirPods Pro：省 S$230 值吗？",
    ],
    scriptStructures: [
      {
        format: "The MRT ANC Demo",
        duration: "45-60s|||45-60秒",
        flow: [
          "0-3s: Hook — loud MRT noise, then cut to peaceful silence with earbuds in.|||0-3秒：钩子——嘈杂的 MRT，然后切到戴上耳机后的宁静。",
          "3-10s: Show the noisy MRT environment — decibel reading on screen.|||3-10秒：展示嘈杂的 MRT 环境——分贝读数上屏。",
          "10-25s: ANC off vs on comparison — dramatic audio split.|||10-25秒：ANC 开关对比——音频分割展示。",
          "25-40s: Transparency mode demo — hear station announcements.|||25-40秒：通透模式——听清站台广播。",
          "40-50s: Price reveal + where to buy in SG.|||40-50秒：价格揭晓 + 新加坡哪里买。",
          "50-60s: CTA — 'Link in bio. Your commute deserves this.'|||50-60秒：CTA——「链接在 bio，你的通勤值得这个升级。」",
        ],
        notes:
          "Film during actual peak hour for maximum authenticity. Use a decibel meter app. The audio split between ANC off/on is the most replayed moment.|||在真正的 peak hour 拍摄，保证真实性。用分贝仪 app。ANC 开关的音频对比是全片重播最多的片段。",
      },
      {
        format: "Budget vs Flagship Comparison",
        duration: "60-90s|||60-90秒",
        flow: [
          "0-5s: Hook — both earbuds in hand, prices on screen.|||0-5秒：钩子——两手各拿一副耳机，价格上屏。",
          "5-15s: Quick intro with specs comparison chart.|||5-15秒：快速介绍 + 参数对比表。",
          "15-40s: ANC test — same MRT, same time, decibel readings for both.|||15-40秒：ANC 测试——同一 MRT、同一时间、分贝对比。",
          "40-60s: Sound quality test — same song, describe the difference.|||40-60秒：音质测试——同一首歌，描述差异。",
          "60-75s: Comfort and features — battery, app, fit.|||60-75秒：舒适度和功能——续航、app、佩戴。",
          "75-85s: Verdict — who should buy which.|||75-85秒：结论——谁该买哪个。",
          "85-90s: CTA — 'Save this if you are deciding between these two.'|||85-90秒：CTA——「在两款之间纠结的话，收藏这条。」",
        ],
        notes:
          "Use split-screen for direct visual comparison. On-screen spec chart at 10s mark. Be specific about which scenarios each earbud wins in.|||用分屏做直接视觉对比。10 秒处上参数表。明确指出每款耳机在哪些场景更强。",
      },
    ],
    ctaSuggestions: [
      {
        type: "click-link",
        text: '"Full review with MRT decibel readings linked in bio. Save this for your next gadget purchase.|||完整评测含 MRT 分贝数据已放 bio 链接。收藏起来，下次买数码再看。"',
        context:
          "Use after a detailed test video. The 'save for later' prompt works because earbuds are a considered purchase.|||放在详细测试视频之后。「收藏再看」提示有效，因为耳机是慎重购买决策。",
      },
      {
        type: "comment",
        text: '"What earbuds are you using for your SG commute? Drop it below — I might test yours next.|||你新加坡通勤用的什么耳机？评论区告诉我——下次可能测你的那款。"',
        context:
          "Generates high comment volume. SG commuters love sharing their gear recommendations.|||带来大量评论。新加坡通勤族喜欢分享自己的装备推荐。",
      },
      {
        type: "follow",
        text: '"I test a new gadget in real SG conditions every week. Follow for honest reviews that actually test in the MRT.|||我每周都在真实新加坡环境测一款新数码。关注我，看真正在 MRT 里测试的诚实评测。"',
        context:
          "Series branding CTA. Tells viewers exactly what value they get by following.|||系列品牌 CTA。明确告诉观众关注后能获得什么价值。",
      },
    ],
    bestFormatRecs: [
      "MRT ANC Demo — highest viral potential and most relatable for SG audience|||MRT 降噪实测——最强病毒传播潜力，SG 观众最有共鸣",
      "Budget vs Flagship Comparison — best conversion and affiliate link clicks|||平价 vs 旗舰对比——最强转化和佣金链接点击",
      "Gym & Sweat Test — strongest in fitness niche, high share rate|||健身出汗实测——健身赛道最强，分享率高",
      "What's in My Bag — softest sell, best for brand collab positioning|||翻包记——最软的植入，最适合品牌合作定位",
    ],
    growthVsConversion:
      "Audio gear sits at the perfect intersection of growth and conversion. ANC demonstration content is inherently viral — the dramatic before/after of noise cancellation is satisfying to watch even for people not shopping for earbuds. This drives growth. For conversion, the key is the price-value proposition: position the Liberty 4 NC as the 'smart choice' for SG consumers who refuse to pay S$350+ for flagship earbuds. The most effective strategy: post 4-5 growth videos (MRT tests, gym tests, ANC demos) to build audience trust. Then post 1-2 conversion videos (comparisons, 'should you buy' verdicts) with affiliate links. SG consumers are value-conscious — content that validates 'you don't need to spend S$350 to get great ANC' converts extremely well.|||音频产品天然处于涨粉和转化的完美交汇点。ANC 演示内容本身就有病毒传播基因——降噪前后的巨大反差看着很爽，不买耳机的人也会看完。这驱动涨粉。转化方面，关键是性价比定位：把 Liberty 4 NC 定位为拒绝花 S$350+ 买旗舰耳机的新加坡消费者的「聪明选择」。最有效的策略：先发 4-5 条涨粉视频（MRT 实测、健身实测、ANC 演示）建立信任。再发 1-2 条转化视频（对比评测、「该不该买」结论）挂佣金链接。新加坡消费者精打细算——验证「不用花 S$350 就能获得顶级降噪」的内容转化率极高。",
    brandCollabAngle:
      "Soundcore actively seeds products to SG tech and lifestyle creators through the Anker Creator Program. Rates for dedicated review posts range from S$200-S$800 for micro KOLs. The Liberty series is a hero product line for Soundcore, meaning brand marketing budgets are higher for this SKU. When pitching Anker SG for a Liberty 4 NC collab: highlight your MRT/commute content engagement data — Anker SG specifically values creators who show their products in authentic local settings. The Soundcore App integration (HearID, custom EQ) is a unique feature that differentiates your review from generic earbud content. Offer a bundle: 1 dedicated review + 1 'what's in my bag' lifestyle feature + 1 comparison video.|||Soundcore 通过 Anker Creator Program 积极向新加坡科技和生活方式创作者 seeding 产品。微型 KOL 的专属测评帖价格在 S$200-S$800。Liberty 系列是 Soundcore 的英雄产品线，品牌在这款产品的营销预算更高。向 Anker SG pitch Liberty 4 NC 合作时：强调你的 MRT/通勤内容互动数据——Anker SG 特别看重创作者在真实本地场景展示产品的能力。Soundcore App 整合功能（HearID、自定义 EQ）是让你区别于一般耳机测评的独特卖点。建议套餐：1 条专属测评 + 1 条「翻包记」生活方式内容 + 1 条对比视频。",
    whatToAvoid: [
      "Only testing in a quiet room — ANC value is proven in NOISE, specifically MRT/bus/cafe noise|||只在安静房间测试——ANC 的价值在于噪音环境，特别是 MRT/巴士/咖啡店的噪音",
      "Not mentioning the Soundcore App features — HearID and custom EQ are key differentiators|||不提 Soundcore App 的功能——HearID 和自定义 EQ 是关键差异化卖点",
      "Comparing only to other budget earbuds — your audience wants to know if they can skip buying AirPods|||只跟其他平价耳机对比——你的观众想知道能不能省下 AirPods 的钱",
      "Skipping the case size mention — pocketability is a key purchase factor for SG commuters|||不提充电盒大小——口袋便携性是新加坡通勤族的核心购买考虑",
      "Not testing call quality on MRT — call performance with background noise is a top-3 purchase criteria|||不在 MRT 上测试通话质量——背景噪音下的通话表现是购买决策前三因素",
    ],
    complianceNotes:
      "All sponsored content for Soundcore products in Singapore must comply with ASAS guidelines. Clearly disclose partnerships with #ad or #sponsored. ANC performance claims should be based on your real-world testing — don't repeat manufacturer marketing claims without verifying. When comparing to competitors (AirPods, Sony, Samsung), ensure your comparison is fair and based on your actual experience with both products — unsubstantiated comparative claims violate ASAS guidelines. For affiliate sales through TikTok Shop, disclosure is required. Soundcore SG products are imported and distributed by Anker Innovations Singapore — the warranty and service centre is located in Singapore.|||所有 Soundcore 产品在新加坡的赞助内容必须遵守 ASAS 指南。用 #ad 或 #sponsored 清晰标注合作。ANC 降噪声明应基于你的真实测试——不要未经验证就重复厂商营销话术。与竞品（AirPods、Sony、Samsung）对比时，确保对比公平且基于两边的真实体验——无根据的对比声明违反 ASAS 指南。TikTok Shop 分销需标注商业关系。Soundcore 新加坡产品由 Anker Innovations Singapore 进口分销，本地有保修和服务中心。",
    globalHashtags: ["#SoundcoreSG", "#Liberty4NC", "#AnkerSG", "#SGTikTok", "#ANCearbuds"],
    trilingualName: {
      en: "Soundcore Liberty 4 NC",
      zh: "Soundcore Liberty 4 NC 自适应降噪耳机",
      ms: "Soundcore Liberty 4 NC",
    },
  },
  {
    id: "prod-002",
    name: "Anker Nano Power Bank 5000mAh|||Anker Nano 5000mAh 充电宝",
    slug: "anker-nano-power-bank-5000",
    category: "gadgets",
    audience: ["gen-z", "millennials", "working-adults", "students", "budget-conscious"],
    contentPotential: 8,
    conversionPotential: 10,
    brandCollabSuitability: 7,
    beginnerFriendly: 10,
    recommendedCreatorNiche: ["gadgets", "lifestyle"],
    recommendedContentFormat: ["demo", "product-review", "unboxing", "comparison"],
    sgRelevance: 10,
    priceBand: "$",
    trendStatus: "evergreen",
    whyPromising:
      "Power banks are the ultimate everyday-carry item for Singaporeans. With heavy phone usage (navigation, payment apps, social media, streaming on commutes), battery anxiety is universal. The Anker Nano's key selling points are perfect for short-form content: ultra-compact size (lipstick-sized), built-in USB-C connector (no cable needed!), 5000mAh capacity (enough for one full phone charge), and Anker's trusted safety reputation. At S$29.90-S$39.90, it's an easy impulse buy. The 'no cable needed' feature is a highly demonstrable wow moment. Conversion rates on power bank content are among the highest in tech accessories — when someone's phone is at 15%, they buy immediately.|||充电宝是新加坡人的终极 EDC 单品。手机重度使用（地图、支付、社交、通勤刷视频）让电量焦虑人人都有。Anker Nano 的核心卖点完美适配短视频：超小体积（口红大小）、自带 USB-C 接口（不用带线！）、5000mAh（够充满一次手机）、Anker 的信任背书。S$29.90-S$39.90 的价格门槛极低，看完就买。「不用带线」这个功能是极具展示性的 wow moment。充电宝内容的转化率在科技配件中名列前茅——当观众手机 15% 电量时，他们直接下单。",
    recommendedPersona:
      "A practical lifestyle creator who films everyday SG routines. Content shows real moments — phone dying during a long day out, the relief of having a power bank, the convenience of no cables. Casual, relatable tone. Ideal for creators who want high conversion with simple, quick-to-produce content. Perfect for affiliate monetisation beginners.|||务实的生活类创作者，拍摄新加坡日常。内容展示真实瞬间——出门一整天手机没电的焦虑、有充电宝的安心、不需要带线的便利。轻松、有共鸣的语调。适合想通过简单快捷的内容获得高转化的创作者。也适合分销变现新手。",
    consumerPainPoints: [
      "Phone dying by 3pm after a full morning of navigation, payments, and social media|||早上出门靠手机导航+支付+社交，下午 3 点就电量见底",
      "Forgetting to bring a charging cable — you have a power bank but can't use it|||忘了带充电线——有充电宝却用不了",
      "Bulky power banks that don't fit in small bags or pockets|||大块头充电宝塞不进小包和口袋",
      "Cheap power banks that charge painfully slow or feel unsafe|||便宜充电宝充电巨慢还让人担心安全问题",
      "Cable mess in bags — tangled wires everywhere|||包里线材乱成一团",
    ],
    whyAudienceCare:
      "This is the most universally relatable product in the catalog — every Singaporean with a smartphone has experienced battery anxiety. The Nano solves this with a uniquely demonstrable feature: plug directly into the phone, no cable. The visual of snapping a lipstick-sized charger directly onto a phone is inherently satisfying content. At under S$40, the purchase barrier is near-zero after one convincing review.|||这是全目录中最有普适性的产品——每个用智能手机的新加坡人都经历过电量焦虑。Nano 用一个极具展示性的功能解决它：直接插手机，不用线。把口红大小的充电器直接怼到手机上的画面天然就有满足感。S$40 不到的价格门槛，看完一条视频就能下单。",
    contentAngles: [
      {
        label: "Phone at 1% — What's in My Bag Rescue|||手机 1% 电量——翻包救命",
        description: "Film a real 'phone dying' moment while out in SG — shopping at Orchard, having lunch at a hawker centre, queuing for something. Pull out the Nano, plug directly into the phone (no cable magic moment), and show the relief. The drama of a dying phone + the satisfying rescue = viral formula.|||在真实的新加坡外出场景拍摄「手机快没电」的瞬间——乌节路逛街、熟食中心吃饭、排队。掏出 Nano，直接插手机（无线的 magic moment），展示被拯救的安心感。手机快挂的戏剧张力 + 被拯救的满足感 = 病毒公式。",
        hookExample: '"My phone was at 2% in the middle of Orchard Road. This S$30 thing saved me.|||我在乌节路逛街手机只剩 2% 电。这个 S$30 的小东西救了我。"',
        shots: [
          { label: "Low battery panic", description: "Phone screen showing 1-2%, no charger in sight, stressed face" },
          { label: "Nano reveal", description: "Pull the tiny Nano out of bag/pocket — show how small it is" },
          { label: "Direct plug moment", description: "Snap directly into phone USB-C port, no cable needed — the wow moment" },
          { label: "Relief & charge progress", description: "Show phone charging, relieved smile, check battery after 15 min" },
        ],
        hashtags: ["#AnkerSG", "#NanoPowerBank", "#SGTikTok", "#EDCSingapore", "#PhoneBatteryLife"],
        tips: ["Film the actual battery percentage on screen — real numbers build credibility", "Use a real SG location for authenticity"],
        warnings: ["⚠ The phone must actually be low battery — staging it kills the authenticity"],
      },
      {
        label: "Size Comparison: Why This Beats Bulky Power Banks|||大小对比：凭什么赢过大块头",
        description: "Line up 3-4 power banks of different sizes including the Nano. Show how the Nano fits in a coin purse, a jeans pocket, even a name card holder. Demonstrate the key differentiator: no cable needed vs traditional power banks with tangled cables.|||把 3-4 个不同大小的充电宝（含 Nano）排成一排。展示 Nano 能放进零钱包、牛仔裤口袋、甚至名片夹。演示核心差异：无需线缆 vs 传统充电宝的线材缠绕。",
        hookExample: '"I compared 4 power banks and only ONE fits in my jeans pocket without a cable.|||我比较了 4 个充电宝，只有一个能塞进我的牛仔裤口袋还不用带线。"',
        shots: [
          { label: "Lineup comparison", description: "All power banks side by side with size and price labels" },
          { label: "Pocket test", description: "Try putting each in a small jeans pocket — only Nano fits" },
          { label: "Cable vs no-cable", description: "Side by side: traditional power bank with tangled cable vs Nano direct plug" },
        ],
        hashtags: ["#AnkerSG", "#NanoPowerBank", "#SizeComparison", "#SGTikTok"],
        tips: ["Include a common bulky power bank that SG viewers might own for instant relatability"],
      },
    ],
    hookLines: [
      '"This S$30 gadget saved me more times than I can count in Singapore.|||这个 S$30 的小东西在新加坡救了我无数次。"',
      '"No cable. No bulk. Just plug and charge. Why did not I buy this sooner?|||不用线。不占地方。怼上去就充。我为什么不早点买？"',
      '"The smallest power bank I have ever used — and it is from Anker.|||我用过最小的充电宝——而且是 Anker 的。"',
      '"My phone died at the worst moment in SG. This saved me in 2 seconds.|||我的手机在最糟糕的时候挂了。这小东西 2 秒救了我。"',
      '"Stop buying cheap power banks on Shopee. Get this Anker one for S$30.|||别在 Shopee 买便宜充电宝了。花 S$30 买这个 Anker。"',
    ],
    titleDirections: [
      "Anker Nano Power Bank: The Only Charger You Need in SG|||Anker Nano 充电宝：你在新加坡唯一需要的充电器",
      "World's Smallest Power Bank? Anker Nano Honest Review|||世界上最小的充电宝？Anker Nano 真实评测",
      "S$30 Gadget Every Singaporean Needs in Their Bag|||每个新加坡人包里都该有的 S$30 好物",
      "No Cable Power Bank: Anker Nano 5000mAh Test|||不用线的充电宝：Anker Nano 5000mAh 实测",
    ],
    scriptStructures: [
      {
        format: "The 30-Second Rescue Reel",
        duration: "25-35s|||25-35秒",
        flow: [
          "0-3s: Hook — phone battery 1% screen, panicked face.|||0-3秒：钩子——手机 1% 电量画面，慌张表情。",
          "3-8s: Context — you are out all day, no charger, no cable.|||3-8秒：场景——出门一整天，没带充电器，没带线。",
          "8-15s: Reveal — pull out Nano, show tiny size, plug directly in.|||8-15秒：揭晓——掏出 Nano，展示小巧体积，直接怼上。",
          "15-25s: Charge progress — show battery climbing %, use phone while charging.|||15-25秒：充电过程——展示电量%回升，边充边用。",
          "25-30s: Price + where to buy.|||25-30秒：价格 + 在哪买。",
          "30-35s: CTA — 'Link in bio. Never have a dead phone in SG again.'|||30-35秒：CTA——「链接在 bio。再也不要在新加坡手机没电。」",
        ],
        notes: "Fast-paced edit. The direct-plug moment is the highlight — slow it down slightly for impact.|||快节奏剪辑。直接怼上的那一刻是精华——稍慢一点让其发酵。",
      },
    ],
    ctaSuggestions: [
      {
        type: "click-link",
        text: '"I linked this exact Anker Nano in my bio — S$30 and the best thing in my bag.|||我把这个 Anker Nano 的链接放 bio 了——S$30，我包里最好的东西。"',
        context: "Best after rescue/demo content. The low price + Anker trust = high click-through.|||放救援/演示内容之后最有效。低价 + Anker 信任 = 高点击率。",
      },
    ],
    bestFormatRecs: [
      "Phone Dying Rescue — highest engagement and share rate|||手机没电救援——最高互动和分享率",
      "Size Comparison — best for conversion and affiliate clicks|||大小对比——最适合转化和佣金点击",
    ],
    growthVsConversion:
      "This product is conversion-first. The need is immediate and universal — anyone watching your video probably has experienced a dead phone before. The low price (S$30) and strong brand trust (Anker) mean viewers convert within 24 hours of watching. Growth comes from the highly shareable 'rescue' format — people tag friends who always have dead phones. Strategy: post 1 viral rescue reel → follow up with comparison/size demo converting video.|||这款产品以转化优先。需求即时且普遍——看视频的人大概率都经历过手机没电。低价（S$30）+ 强品牌信任（Anker）= 观众 24 小时内下单。涨粉靠高分享率的「救援」格式——观众会 @ 那个手机永远没电的朋友。策略：发 1 条病毒救援短视频 → 跟进 1 条对比/大小演示转化视频。",
    brandCollabAngle:
      "Anker actively runs affiliate programs through TikTok Shop SG with commission rates of 10-15% for power banks. The Nano series is a volume seller — even a small audience can drive meaningful sales. Position yourself as the 'EDC/Everyday Carry expert' who tests all portable chargers in real SG conditions.|||Anker 通过 TikTok Shop SG 积极运营分销计划，充电宝佣金率 10-15%。Nano 系列是走量产品——即使小体量也能带来实质销售。将自己定位为在真实新加坡场景测试所有便携充电器的「EDC/每日携带专家」。",
    whatToAvoid: [
      "Overcomplicating a simple product — the value is 'small, no cable, S$30, Anker quality'|||把一个简单产品讲得太复杂——价值就是「小、不用线、S$30、Anker 品质」",
      "Not showing the direct USB-C plug clearly — it's the hero feature|||没有清晰展示直插 USB-C——这是核心卖点",
    ],
    complianceNotes:
      "Anker products sold in Singapore through official channels have local warranty support. When promoting, verify the product is available from authorised SG retailers (Anker Official Store on Shopee/Lazada, Challenger, etc.). Disclose affiliate relationships per ASAS guidelines.|||通过官方渠道在新加坡销售的 Anker 产品享受本地保修。推广时确认产品在新加坡授权渠道（Shopee/Lazada Anker 官方旗舰店、Challenger 等）有售。按 ASAS 指南披露分销关系。",
    globalHashtags: ["#AnkerSG", "#NanoPowerBank", "#SGTikTok", "#EDCSingapore"],
    trilingualName: {
      en: "Anker Nano Power Bank 5000mAh",
      zh: "Anker Nano 5000mAh 迷你充电宝",
      ms: "Anker Nano Power Bank 5000mAh",
    },
  },
  {
    id: "prod-003",
    name: "Soundcore Boom Go 3i|||Soundcore Boom Go 3i 蓝牙音箱",
    slug: "soundcore-boom-go-3i",
    category: "gadgets",
    audience: ["gen-z", "millennials", "working-adults", "fitness-active", "homebody"],
    contentPotential: 10,
    conversionPotential: 8,
    brandCollabSuitability: 9,
    beginnerFriendly: 9,
    recommendedCreatorNiche: ["lifestyle", "gadgets"],
    recommendedContentFormat: ["demo", "unboxing", "comparison", "day-in-the-life"],
    sgRelevance: 9,
    priceBand: "$$",
    trendStatus: "hot",
    whyPromising:
      "Portable Bluetooth speakers are a top-performing category on SG TikTok, driven by outdoor lifestyle, camping, cycling, beach days, and home entertainment content. The Boom Go 3i combines four highly demonstrable features: 15W loud sound from a palm-sized body (91dB), IP68 waterproof (can be submerged), 4800mAh power bank (charges your phone), and LED light show that syncs to music. Every feature is a content hook. IP68 waterproof test videos are some of the most viral tech content formats — pouring water on a speaker while music plays is inherently watchable. The power bank feature differentiates it from every competitor at this price point. SG's outdoor culture (East Coast Park, Sentosa, cycling paths, camping at Pulau Ubin) provides endless filming backdrops.|||便携蓝牙音箱是 SG TikTok 上表现最强的品类之一，由户外生活方式、露营、骑行、海滩日和家庭娱乐内容推动。Boom Go 3i 集四大展示性功能于一身：手掌大小却有 15W 洪亮声音（91dB）、IP68 防水（可浸泡）、4800mAh 充电宝（给手机充电）、随音乐律动的 LED 灯效。每个功能都是一个内容钩子。IP68 防水测试视频是科技类内容中最具病毒性的格式之一——边淋水边放音乐，天生让人想看完。充电宝功能让它在这个价位上跟所有竞品拉开差距。新加坡的户外文化（东海岸公园、圣淘沙、骑行道、乌敏岛露营）提供了无穷的拍摄场景。",
    recommendedPersona:
      "An outdoor-loving lifestyle creator who films in real SG locations — parks, beaches, cycling trails, campsites. Energetic, fun, authentic. Should be comfortable showing outdoor activities and product durability tests. The 'SG adventurer' persona resonates strongly.|||热爱户外的生活方式创作者，在真实新加坡场景拍摄——公园、海滩、骑行道、露营地。有活力、有趣、真实。愿意展示户外活动和产品耐用测试。「新加坡冒险家」人设最能产生共鸣。",
    consumerPainPoints: [
      "Phone speaker not loud enough for outdoor gatherings, beach days, or cycling|||手机扬声器在户外聚会、海滩或骑行时音量不够",
      "Speakers that die when splashed — can't use by the pool or in sudden SG rain|||音箱一碰水就坏——泳池边和新加坡突降暴雨都不能用",
      "Phone battery dying while playing music outdoors — need to choose between music and phone charge|||户外放音乐时手机快没电——要在音乐和手机电量之间二选一",
      "Bulky speakers that are awkward to carry on hikes or clip to a backpack|||大块头音箱徒步携带不便，没法夹在背包上",
      "Speakers that sound tinny and weak outdoors where there are no walls to reflect sound|||户外没有墙壁反射，音箱听起来单薄无力",
    ],
    whyAudienceCare:
      "Singaporeans love outdoor activities but face unique constraints: sudden rain, limited space, and the need for multi-functional gear. The Boom Go 3i solves four problems at once — it's a speaker, a power bank, waterproof, and has party LED lights. Every outdoor content category (camping, cycling, beach, BBQ, hiking) is a natural filming scenario. The product demonstrates beautifully on camera: water splashing, LED glowing in the dark, clipping onto a backpack — it's content gold.|||新加坡人热爱户外活动，但有独特痛点：突然下雨、空间有限、需要多功能装备。Boom Go 3i 一次性解决四个问题——是音箱、是充电宝、防水、还有派对 LED。每个户外内容赛道（露营、骑行、海滩、BBQ、徒步）都是天然的拍摄场景。这款产品在镜头前表现极佳：水花四溅、暗夜 LED 发光、夹在背包上——天生就是内容宝藏。",
    contentAngles: [
      {
        label: "IP68 Water Test: Extreme Edition|||IP68 防水极限测试",
        description: "The most viral format for speakers. Stage 1: pour water heavily while music plays. Stage 2: fully submerge in a clear container for 30 seconds — music still playing underwater. Stage 3: 1-meter drop test. Stage 4: post-test, play music to prove it still works perfectly. Film outdoors in SG — a pool, the beach, or during actual rain.|||音箱类最病毒的内容格式。阶段一：大量淋水，音乐持续播放。阶段二：完全浸入透明容器 30 秒——水下音乐仍在播。阶段三：1 米跌落测试。阶段四：测试后播放音乐验证完美运行。在新加坡户外拍摄——泳池、海滩或真雨中。",
        hookExample: '"IP68 waterproof? Let me test it myself — this is more than just a light drizzle.|||IP68 防水？我自己来测——这可不是只淋点小雨。"',
        shots: [
          { label: "Heavy water pour", description: "Pour water directly onto speaker while music plays — uninterrupted audio is the proof" },
          { label: "Full submersion", description: "Submerge in clear container — show music still playing through water" },
          { label: "1m drop", description: "Drop onto grass/sand — slow motion capture for drama" },
          { label: "Post-test playback", description: "Play music after all tests — prove it survived everything" },
        ],
        hashtags: ["#SoundcoreSG", "#BoomGo3i", "#IP68Test", "#WaterproofSpeaker", "#SGTikTok"],
        tips: ["Use clear container for submersion — viewers need to SEE the speaker underwater", "Film outdoors in real SG environment for authenticity"],
        warnings: ["⚠ Must film outdoors for real — studio water tests are 10x less convincing", "⚠ Ensure audio is clearly audible in the video throughout the test"],
      },
      {
        label: "Outdoor Camping: The Full Experience|||户外露营：完整体验",
        description: "Take the Boom Go 3i on a real SG camping trip (East Coast Park, Pulau Ubin). Clip it to your backpack while hiking, show the LED lights at night around the campfire, use the power bank to charge your dying phone. This is a lifestyle/aspirational format that showcases all 4 key features in one naturally flowing narrative.|||带着 Boom Go 3i 去一次真正的新加坡露营（东海岸公园、乌敏岛）。徒步时夹在背包上，晚上篝火旁展示 LED 灯效，用充电宝给快没电的手机充电。这是生活方式/向往感的内容格式，在一个流畅的叙事中展示全部 4 个核心功能。",
        hookExample: '"Most important hiking gear? Not protein bars — this speaker.|||徒步最重要的装备？不是蛋白棒——是这个音箱。"',
        shots: [
          { label: "Backpack clip", description: "Clip speaker to backpack shoulder strap — show stability while walking" },
          { label: "Campsite setup", description: "Speaker at campsite with tent, bonfire, music — atmospheric wide shot" },
          { label: "Night LED glow", description: "LED light show synced to music in the dark — the most shareable visual" },
          { label: "Emergency charge", description: "Phone dying, plug into speaker to charge — the 'saved the day' moment" },
        ],
        hashtags: ["#SoundcoreSG", "#BoomGo3i", "#SGCamping", "#OutdoorSG", "#SGTikTok"],
        tips: ["Film during golden hour (6-7pm in SG) for the best outdoor light", "Show the phone actually charging from the speaker — proof beats claims"],
      },
    ],
    hookLines: [
      '"I poured water on this speaker while it was playing music — what happened next shocked me.|||我往这个正在放歌的音箱上倒水——接下来发生的惊到我了。"',
      '"This tiny speaker is louder than my TV. 91dB from something this small is insane.|||这个小音箱比我的电视还响。这么小的东西发出 91dB，太疯狂了。"',
      '"A speaker that charges your phone? I tested the Boom Go 3i at a BBQ and it saved the night.|||会给你手机充电的音箱？我在 BBQ 实测了 Boom Go 3i，它救了整个晚上。"',
      '"I clipped this speaker to my bag and hiked for 5km — it did not fall once.|||我把这个音箱夹在包上徒步了 5 公里——一次都没掉。"',
      '"4 reasons this S$XX speaker beats everything else at its price.|||这个 S$XX 的音箱凭什么在同等价位秒杀所有对手，4 个理由。"',
    ],
    titleDirections: [
      "Soundcore Boom Go 3i: IP68 Waterproof Test in SG|||Soundcore Boom Go 3i：新加坡 IP68 防水实测",
      "The Outdoor Speaker That Charges Your Phone: Boom Go 3i|||能给手机充电的户外音箱：Boom Go 3i",
      "Best Bluetooth Speaker Under S$100 in Singapore?|||新加坡 S$100 以内最强蓝牙音箱？",
      "Boom Go 3i Camping Test: Music, LED, and Emergency Charge|||Boom Go 3i 露营实测：音乐、LED 和紧急充电",
    ],
    scriptStructures: [
      {
        format: "The Full Outdoor Demo",
        duration: "60-90s|||60-90秒",
        flow: [
          "0-5s: Hook — clip speaker to bag, start hiking with music.|||0-5秒：钩子——把音箱夹包上，边徒步边放音乐。",
          "5-20s: Show the speaker features while hiking — size, clip, sound.|||5-20秒：徒步中展示音箱特点——大小、夹扣、音质。",
          "20-40s: Camp setup — speaker at campsite, LED lights on.|||20-40秒：搭营——音箱放营地，LED 灯亮。",
          "40-60s: Emergency charge — phone dying, use power bank feature.|||40-60秒：紧急充电——手机快没电，用充电宝功能。",
          "60-75s: Water splash test — sudden rain or water pour.|||60-75秒：淋水测试——突然下雨或倒水。",
          "75-90s: Verdict + CTA — 'Link in bio. Your next outdoor trip needs this.'|||75-90秒：总结 + CTA——「链接在 bio，你下次户外出行需要它。」",
        ],
        notes: "Film in one continuous outdoor trip for narrative consistency. Multiple SG locations in one video = high watch time.|||在一次连续的户外出行中拍摄，保持叙事连贯。一个视频中多个新加坡场景 = 高完播率。",
      },
    ],
    ctaSuggestions: [
      {
        type: "click-link",
        text: '"I linked this speaker (and the camping gear) in my bio. Save this for your next outdoor trip.|||我把这个音箱（和露营装备）的链接放 bio 了。收藏起来，下次户外出行用得上。"',
        context: "After outdoor/camping content. Multiple purchase links = higher total conversion.|||放在户外/露营内容之后。多个购买链接 = 更高总转化。",
      },
    ],
    bestFormatRecs: [
      "IP68 Water Test — most viral, highest share rate|||IP68 防水测试——最病毒，最高分享率",
      "Outdoor Camping Experience — best for brand positioning and lifestyle appeal|||户外露营体验——最适合品牌定位和生活方式种草",
    ],
    growthVsConversion:
      "This product is a growth engine. Every feature (waterproof, loud sound, LED, power bank) is a separate content hook that appeals to different audiences. Waterproof tests attract tech/gadget viewers, camping content attracts outdoor enthusiasts, LED light show attracts party/lifestyle viewers. Strategy: create 4-5 videos each showcasing a different feature in a different SG scenario. Conversion follows naturally — when a viewer sees the same product solve 4-5 different problems, the purchase decision is already made.|||这款产品是涨粉引擎。每个功能（防水、大音量、LED、充电宝）都是一个独立的内容钩子，吸引不同的受众群体。防水测试吸引科技/数码观众，露营内容吸引户外爱好者，LED 灯效吸引派对/生活方式观众。策略：创作 4-5 条视频，每条展示一个不同功能、在不同新加坡场景。转化自然跟上——当观众看到同一个产品解决 4-5 个不同问题，购买决策已经做完了。",
    brandCollabAngle:
      "Soundcore's Boom series is aggressively marketed through TikTok Shop SG with strong affiliate commissions (10-15%). The Boom Go 3i is a hero product — Anker SG invests heavily in KOL partnerships for this line. When pitching: demonstrate your outdoor content capabilities. The ideal collab package: 1 IP68 water test video + 1 outdoor/camping experience video + 1 party/LED light show video. Bundle pricing: S$400-S$800 for micro KOLs. Highlight your real SG outdoor location access as a differentiator.|||Soundcore Boom 系列通过 TikTok Shop SG 大举推广，佣金丰厚（10-15%）。Boom Go 3i 是英雄产品——Anker SG 在该系列投入大量 KOL 合作预算。Pitch 时展示你的户外内容能力。理想合作套餐：1 条 IP68 防水测试 + 1 条户外/露营体验 + 1 条派对/LED 灯光秀。微型 KOL 套餐价：S$400-S$800。强调你能拍摄真实新加坡户外场景的独特优势。",
    whatToAvoid: [
      "Testing waterproof feature indoors in a sink — the outdoor context is everything|||在室内水槽测试防水——户外场景才是核心",
      "Not showing the power bank feature — it's the #1 differentiator from competitors|||不展示充电宝功能——这是和竞品的#1 差异点",
      "Filming LED lights in daylight — they are barely visible; must film in the dark|||白天拍 LED 灯——基本看不到；必须暗光拍摄",
    ],
    complianceNotes:
      "IP68 rating means the device is dust-tight and can withstand immersion beyond 1 meter. When demonstrating waterproof capability, clarify that IP68 testing was done under controlled lab conditions. Continuous exposure to water (especially saltwater at the beach) may affect long-term performance. The power bank feature is designed for emergency phone charging, not as a primary power source.|||IP68 表示防尘且可承受超过 1 米浸泡。展示防水功能时说明 IP68 测试是在受控实验室条件下完成的。持续接触水（特别是海滩盐水）可能影响长期性能。充电宝功能设计用于紧急手机充电，非主要电源。",
    globalHashtags: ["#SoundcoreSG", "#BoomGo3i", "#SGTikTok", "#OutdoorSG", "#WaterproofSpeaker"],
    trilingualName: {
      en: "Soundcore Boom Go 3i",
      zh: "Soundcore Boom Go 3i 便携蓝牙音箱",
      ms: "Soundcore Boom Go 3i",
    },
  },
  {
    id: "prod-004",
    name: "eufy Security SoloCam S340|||eufy Security SoloCam S340 无线安防摄像头",
    slug: "eufy-solocam-s340",
    category: "home",
    audience: ["working-adults", "young-parents", "millennials", "homebody"],
    contentPotential: 8,
    conversionPotential: 8,
    brandCollabSuitability: 8,
    beginnerFriendly: 7,
    recommendedCreatorNiche: ["home", "lifestyle", "gadgets"],
    recommendedContentFormat: ["demo", "problem-solution", "unboxing", "day-in-the-life"],
    sgRelevance: 9,
    priceBand: "$$$",
    trendStatus: "rising",
    whyPromising:
      "Home security is a growing concern for Singapore homeowners — HDB and condo residents alike want peace of mind. The SoloCam S340's key selling points are perfect for home/lifestyle TikTok: completely wireless (solar panel powered, no wiring needed — huge for renters!), 2K resolution with dual lenses, local storage (no monthly subscription fee — the key differentiator vs Ring/Arlo), and AI human detection. The 'no subscription' angle is a killer conversion point — Singaporeans hate recurring fees. The solar panel eliminates the #1 objection to security cameras: 'I don't want to deal with wiring or battery changes.' Home content has longer shelf life on TikTok — security camera videos get consistent search traffic for months.|||家居安防是新加坡业主日益关注的问题——HDB 和公寓住户都想有安心保障。SoloCam S340 的核心卖点完美适配家居/生活类 TikTok：完全无线（太阳能供电，无需布线——租客福音！）、2K 双镜头分辨率、本地存储（无月费——vs Ring/Arlo 的关键差异）、AI 人形检测。「不用交月费」是杀手级转化点——新加坡人最讨厌订阅费。太阳能板消除了安防摄像头的#1 反对理由：「不想弄电线和换电池」。家居内容在 TikTok 上有更长的生命周期——安防摄像头视频可以持续数月获得搜索流量。",
    recommendedPersona:
      "A home/lifestyle creator who films in a real HDB or condo. Content focuses on practical home upgrades, smart home tech, and solutions for Singapore living spaces. Trustworthy, detail-oriented, relatable to fellow homeowners and renters.|||家居/生活方式创作者，在真实 HDB 或公寓拍摄。内容聚焦实用家居升级、智能家居科技、新加坡居住空间解决方案。值得信赖、注重细节、能引起其他业主和租客共鸣。",
    consumerPainPoints: [
      "Package theft or unknown visitors at the door while at work all day|||白天上班时门口快递被偷或陌生人逗留",
      "Security cameras that require professional installation and drilling (not rental-friendly)|||需要专业安装和钻孔的摄像头（不适合租客）",
      "Monthly subscription fees for cloud storage — adds up to hundreds per year|||云存储每月订阅费——一年下来好几百",
      "Cameras that die after a few months when the battery runs out and you forget to charge|||摄像头用几个月就因忘记充电而罢工",
      "False alerts triggered by cats, birds, or passing cars instead of actual humans|||猫、鸟、路过的车触发假警报，而不是真人",
    ],
    whyAudienceCare:
      "Singapore has one of the highest rates of online shopping in the world — and with that comes package delivery anxiety. Almost every HDB/condo dweller has worried about a package left at the door. The 'see who's at your door from your phone' use case is immediately relatable. Home security content also appeals to a higher-income, higher-purchase-intent audience — which means more valuable affiliate conversions and more attractive brand collab opportunities. eufy is the sister brand of Anker, giving it instant trust credibility.|||新加坡是全球网购率最高的国家之一——随之而来的是快递焦虑。几乎每个 HDB/公寓住户都担心过门口的快递。用手机看门口谁来了——这个使用场景让人秒懂。安防内容还能触达更高收入、更高购买意向的受众——意味着更有价值的佣金转化和更吸引人的品牌合作机会。eufy 是 Anker 的姐妹品牌，自带信任背书。",
    contentAngles: [
      {
        label: "HDB Doorstep Security Setup|||HDB 门口安防安装全攻略",
        description: "Film the complete setup process of installing the SoloCam S340 at an HDB front door — no drilling, no wiring, solar panel placement. Show the before (worrying about packages, not knowing who's at the door) and after (real-time phone alerts, 2K clear footage, AI detection). This is a high-value practical guide that gets saved and revisited.|||完整拍摄在 HDB 门口安装 SoloCam S340 的过程——不用钻孔、不用布线、太阳能板摆放。展示安装前（担心快递、不知道谁在门口）和安装后（手机实时提醒、2K 清晰画面、AI 检测）。这是一条高价值的实用指南，观众会收藏回看。",
        hookExample: '"I installed a wireless security camera at my HDB door — no drilling, no electrician, 15 minutes.|||我在 HDB 门口装了一个无线摄像头——不用钻孔、不用电工、15 分钟搞定。"',
        shots: [
          { label: "Before: package at door unmonitored", description: "Show the anxiety of leaving packages unattended — the problem" },
          { label: "Unboxing and setup", description: "Show all components, solar panel, magnetic mount — simplicity is the message" },
          { label: "App setup walkthrough", description: "Show the eufy Security app, AI detection settings, local storage info" },
          { label: "After: phone alert demo", description: "Have someone walk up to the door — show real-time alert and 2K footage on phone" },
        ],
        hashtags: ["#eufySG", "#SoloCamS340", "#HDBHome", "#SmartHomeSG", "#SGTikTok"],
        tips: ["Show the 'no subscription' message in the app — it's the strongest conversion point", "Film in a real HDB corridor for maximum relevance"],
        warnings: ["⚠ Check HDB/condo regulations on external camera placement before filming", "⚠ Blur neighbours' doors/faces for privacy — this is legally important in SG"],
      },
      {
        label: "Solar vs Battery: 30-Day Test|||太阳能 vs 电池：30 天实测",
        description: "Install the SoloCam S340 with solar panel and run it for 30 days without touching it. Document the battery level at Day 1, Day 7, Day 15, Day 30. Show that the solar panel actually keeps it running indefinitely — the ultimate proof of 'set and forget.'|||安装含太阳能板的 SoloCam S340，30 天不碰它。记录第 1 天、第 7 天、第 15 天、第 30 天的电量。证明太阳能板真的能让它持续运转——「装了就忘」的终极证明。",
        hookExample: '"I installed this solar security camera and ignored it for 30 days — here is the battery level.|||我装了这个太阳能摄像头，30 天完全不管它——来看看还剩多少电。"',
        shots: [
          { label: "Day 1 install", description: "Set up camera and solar panel, show 100% battery" },
          { label: "Weekly battery checks", description: "Day 7, 15, 30 — show battery level each time, timelapse of footage highlights" },
          { label: "Weather impact", description: "Note how SG rain and cloudy days affect solar charging — honest assessment" },
        ],
        hashtags: ["#eufySG", "#SolarSecurity", "#SmartHomeSG", "#30DayTest", "#SGTikTok"],
        tips: ["Include at least one rainy week — SG weather is the real test", "Show the camera footage quality at night — a key concern for security buyers"],
      },
    ],
    hookLines: [
      '"No monthly fee. No wiring. No drilling. This security camera runs on solar and I tested it for 30 days.|||没有月费。不用布线。不用钻孔。这个太阳能摄像头我测了 30 天。"',
      '"I was tired of worrying about packages left at my HDB door — so I installed this.|||我受够了天天担心 HDB 门口快递被偷——于是装了这个。"',
      '"The security camera that does NOT charge you a subscription. Here is my honest review after 1 month.|||不需要交月费的安防摄像头。一个月的真实使用体验。"',
      '"I tested this solar camera through a full SG rainy week — the battery barely dropped.|||我在新加坡的雨季测了一周这个太阳能摄像头——电量几乎没掉。"',
    ],
    titleDirections: [
      "eufy SoloCam S340: The No-Subscription Security Camera for SG Homes|||eufy SoloCam S340：新加坡家庭的无月费安防摄像头",
      "Wireless Solar Security Camera Setup in HDB (No Drilling)|||HDB 无线太阳能安防摄像头安装（无需钻孔）",
      "30 Days with the eufy SoloCam S340: Battery, Footage, Honest Review|||eufy SoloCam S340 使用 30 天：电量、画面、真实评测",
    ],
    scriptStructures: [
      {
        format: "The Complete Setup + First Impressions",
        duration: "60-90s|||60-90秒",
        flow: [
          "0-5s: Hook — 'I finally solved my HDB delivery anxiety.' Show package at door.|||0-5秒：钩子——「我终于解决了 HDB 快递焦虑。」展示门口快递。",
          "5-15s: Problem — packages left unattended, not knowing who is at the door.|||5-15秒：痛点——快递没人管、不知道谁在门口。",
          "15-35s: Unboxing + setup — show every component, how easy it is (no wiring!).|||15-35秒：开箱+安装——展示每个组件，强调超简单（无需布线！）。",
          "35-55s: App walkthrough — AI detection,local storage, NO monthly fee.|||35-55秒：App 演示——AI 检测、本地存储、不用月费。",
          "55-75s: Demo — someone walks to door, phone gets alert, show 2K footage.|||55-75秒：演示——有人走到门口、手机收到提醒、展示 2K 画面。",
          "75-90s: CTA — 'Link in bio. Peace of mind for your home.'|||75-90秒：CTA——「链接在 bio。给家一份安心。」",
        ],
        notes: "Film in actual HDB/c apartment for maximum SG relevance. The 'no subscription' point should be emphasised visually with a price comparison chart.|||在真实 HDB/公寓拍摄，最大化新加坡共鸣。「不用月费」这点要用价格对比图表重点突出。",
      },
    ],
    ctaSuggestions: [
      {
        type: "click-link",
        text: '"I linked this camera in my bio — no subscription, local storage, solar powered.|||我把这个摄像头的链接放 bio 了——无月费、本地存储、太阳能供电。"',
        context: "After setup / review content. The 'no subscription' angle is the #1 conversion trigger.|||放安装/评测内容之后。「无月费」是最强转化触发点。",
      },
    ],
    bestFormatRecs: [
      "Installation + Setup Guide — best for long-term search and saves|||安装指南——最佳长期搜索和收藏",
      "30-Day Battery Test — strongest trust builder|||30 天电量实测——最强信任建设",
    ],
    growthVsConversion:
      "Home security content has a longer content lifecycle than typical tech reviews — viewers research security cameras over days or weeks before purchasing. This means your content needs to serve both awareness (growth) and consideration (conversion) roles. Strategy: post the 'setup guide' first — this gets saved and searched for months. Follow with the '30-day test' to close the trust gap. The 'no subscription' message is the ultimate conversion closer — every competitor charges monthly fees.|||家居安防内容比一般科技评测有更长的内容生命周期——观众会在数天甚至数周内反复研究后才购买。这意味着你的内容需要同时满足认知（涨粉）和考虑（转化）两个角色。策略：先发「安装指南」——这条会被收藏和搜索数月。再跟进「30 天实测」来填补信任差距。「无月费」是终极转化闭环——所有竞品都收月费。",
    brandCollabAngle:
      "eufy (Anker's smart home brand) actively seeks Singapore-based home and lifestyle creators. The SoloCam series is a priority product. When pitching: emphasise your real SG home setting — eufy values authentic local installation content over studio reviews. Highlight the 'no subscription' angle — it's eufy's core marketing message that differentiates from Ring and Arlo. Collab rates: S$300-S$700 per dedicated review for micro KOLs.|||eufy（Anker 旗下智能家居品牌）积极寻找新加坡家居和生活类创作者。SoloCam 系列是重点产品。Pitch 时强调你的真实新加坡家居环境——eufy 更看重真实本地安装内容，而非棚拍评测。突出「无月费」角度——这是 eufy vs Ring/Arlo 的核心差异化营销信息。合作价格：微型 KOL 专属评测 S$300-S$700。",
    whatToAvoid: [
      "Not checking installation rules — some HDB/condo management has specific camera placement guidelines|||没有检查安装规定——有些 HDB/公寓管理有具体的摄像头摆放要求",
      "Skipping the local storage explanation — 'no subscription' is THE differentiator, explain it clearly|||跳过本地存储说明——「无月费」是核心差异点，要讲清楚",
      "Filming other residents without blurring — privacy laws in SG are strict|||拍摄其他居民不打码——新加坡隐私法规严格",
    ],
    complianceNotes:
      "Security camera installation in Singapore must comply with PDPA (Personal Data Protection Act) guidelines. Do not point cameras directly at neighbours' doors or windows. In HDB common corridors, check with Town Council regarding camera placement. The camera's local storage means footage is stored on-device (not cloud), which is a strong privacy selling point for SG consumers.|||在新加坡安装安防摄像头必须遵守 PDPA（个人数据保护法）指南。不要将摄像头直接对准邻居的门窗。在 HDB 公共走廊安装前，应咨询市镇理事会。摄像头本地存储意味着录像存在设备本身（非云端），这对注重隐私的新加坡消费者来说是强有力的卖点。",
    globalHashtags: ["#eufySG", "#SoloCamS340", "#SmartHomeSG", "#HDBLiving", "#SGTikTok"],
    trilingualName: {
      en: "eufy Security SoloCam S340",
      zh: "eufy Security SoloCam S340 太阳能安防摄像头",
      ms: "eufy Security SoloCam S340",
    },
  },
  {
    id: "prod-005",
    name: "Anker MagGo 3-in-1 Charging Station|||Anker MagGo 三合一无线充电站",
    slug: "anker-maggo-3in1-charging-station",
    category: "gadgets",
    audience: ["millennials", "working-adults", "beauty-enthusiasts", "homebody"],
    contentPotential: 8,
    conversionPotential: 9,
    brandCollabSuitability: 9,
    beginnerFriendly: 9,
    recommendedCreatorNiche: ["lifestyle", "home"],
    recommendedContentFormat: ["demo", "unboxing", "day-in-the-life", "grwm"],
    sgRelevance: 8,
    priceBand: "$$$",
    trendStatus: "rising",
    whyPromising:
      "Desk setup and 'nightstand tech' content is explosively popular on TikTok globally and in SG. The MagGo 3-in-1 charges iPhone, Apple Watch, and AirPods simultaneously — the holy grail of cable management. The foldable, travel-friendly design is perfect for SG creators who travel frequently to JB, Bangkok, Bali. Visual transformation content (messy cables → clean wireless setup) is inherently satisfying and drives high save rates. Anker's MagGo line uses Apple-certified MagSafe technology, giving it premium credibility. At S$129-S$169, the price commands an attractive affiliate commission while still being an aspirational-but-achievable purchase. Desk tour and nightstand routine content have strong evergreen search value.|||桌面布置和「床头柜科技」内容在全球 TikTok 和新加坡都超火。MagGo 三合一同时给 iPhone、Apple Watch 和 AirPods 充电——线材管理的终极方案。可折叠、便携设计对经常去 JB、曼谷、巴厘岛的新加坡创作者来说完美。视觉转变内容（杂乱的数据线 → 整洁的无线充电站）天生就有满足感，驱动高收藏率。Anker 的 MagGo 线使用 Apple 认证的 MagSafe 技术，自带高端公信力。S$129-S$169 的定价既有吸引力的佣金，又属于「向往但买得起」的范畴。桌面 tour 和睡前 routine 内容有很强的长期搜索价值。",
    recommendedPersona:
      "A lifestyle/home creator with an aesthetically-minded audience. Content style is polished but authentic — desk tours, room makeovers, daily routines. Comfortable showing personal spaces (bedroom, desk, nightstand). The 'organised life' aesthetic resonates strongly with SG millennials.|||面向关注美学的受众的生活方式/家居创作者。内容风格精致但真实——桌面 tour、房间改造、日常 routine。不介意展示个人空间（卧室、书桌、床头柜）。「有序生活」美学在新加坡千禧一代中有强烈共鸣。",
    consumerPainPoints: [
      "Three different charging cables cluttering the nightstand or desk — iPhone, Watch, AirPods|||三条不同的充电线堆满床头柜或桌面——iPhone、Watch、AirPods",
      "Forgetting to charge one device and leaving the house with a dead Apple Watch|||忘记充某一个设备，出门发现 Apple Watch 没电",
      "Bulky charging stands that can't be packed for travel — stuck with multiple cables in hotels|||笨重的充电座没法带出门旅行——在酒店还是得带一堆线",
      "Cheap 3-in-1 chargers that overheat or charge painfully slow|||便宜的三合一充电器要么过热要么充电巨慢",
      "Cable mess ruining the aesthetic of a carefully curated desk setup|||线材乱糟糟毁了精心布置的桌面",
    ],
    whyAudienceCare:
      "The 'one device to charge everything' promise is universally appealing to Apple users — and Singapore has one of the highest iPhone penetration rates in the world. Desk setup and nightstand content is aspirational yet achievable: viewers can imagine this product on their own nightstand. The foldable design adds a travel dimension that makes the product relevant for Singaporeans who take frequent short trips. The visual transformation (messy cables → clean MagGo) is inherently satisfying content.|||「一个设备充所有」的承诺对 Apple 用户有着普适的吸引力——新加坡的 iPhone 普及率全球最高之一。桌面布置和床头柜内容有向往感又不脱离现实：观众能想象这个产品出现在自己的床头柜上。可折叠设计增加了旅行维度，让产品跟频繁短途出行的新加坡人更相关。视觉转变（杂乱线材 → 整洁 MagGo）天然就是让人满足的内容。",
    contentAngles: [
      {
        label: "Desk Setup Transformation: Cable Chaos to Clean|||桌面改造：从线材灾难到整洁无线",
        description: "Start with a 'before' shot of a messy desk — three different cables, devices scattered, charging chaos. Then introduce the MagGo 3-in-1 and film the clean setup process. The 'after' reveal: one clean stand, three devices charging simultaneously, zero visible cables. This format is one of the highest-performing visual transformation formats on TikTok.|||从「before」开始——桌面乱七八糟，三条不同的线，设备散落一地，充电混乱。然后展示 MagGo 三合一并拍摄清理安装过程。「after」揭示：一个整洁的充电座，三台设备同时充电，零可见线材。这是 TikTok 上表现最强的视觉转变格式之一。",
        hookExample: '"My desk used to look like a cable disaster — until I found this one charging station.|||我的桌面以前简直是线材灾难——直到我发现这个充电站。"',
        shots: [
          { label: "Before chaos", description: "Show the messy desk with 3 cables, scattered devices — the pain point visual" },
          { label: "Unboxing MagGo", description: "Slow unboxing, show compact foldable design, Apple MagSafe certification" },
          { label: "Setup process", description: "Place MagGo on desk, place iPhone/Watch/AirPods — satisfying click sound for MagSafe" },
          { label: "After reveal", description: "Wide shot of clean desk, all 3 devices charging, no cables — the satisfying payoff" },
        ],
        hashtags: ["#AnkerSG", "#MagGo", "#DeskSetup", "#SGTikTok", "#CableManagement"],
        tips: ["Film in natural daylight for the cleanest aesthetic", "The MagSafe snap sound/visual is deeply satisfying — capture it close-up"],
        warnings: ["⚠ MagGo requires MagSafe-compatible iPhone (12 or later) — clarify this for viewers"],
      },
      {
        label: "Travel Nightstand: Hotel Room Essential|||旅行床头柜：酒店必备好物",
        description: "Film in a hotel room (JB, Bangkok, or a staycation in SG). Unpack the MagGo, fold it open, set it up on the hotel nightstand. Show how one compact device replaces three cables and adapters. Emphasise the foldable design — it takes up minimal space in luggage. This format appeals to Singaporean travellers who take frequent short trips.|||在酒店房间拍摄（JB、曼谷、或新加坡 staycation）。打开行李箱，拿出 MagGo，展开，放在酒店床头柜。展示一个紧凑设备如何替代三条线和三个充电头。强调可折叠设计——在行李箱中几乎不占空间。这个格式吸引经常短途出行的新加坡旅行者。",
        hookExample: '"I used to pack 3 chargers for every trip. Now I only bring this one thing.|||我以前每次出门都要带 3 个充电器。现在只带这一个。"',
        shots: [
          { label: "Packing", description: "Show MagGo folded flat going into a small bag — size comparison to 3 cables + adapters" },
          { label: "Hotel nightstand setup", description: "Unfold MagGo on hotel nightstand, charge all 3 devices — travel luxury moment" },
          { label: "Morning after", description: "Wake up to fully charged iPhone, Watch, AirPods — the effortless result" },
        ],
        hashtags: ["#AnkerSG", "#MagGo", "#TravelEssentials", "#SGTikTok", "#HotelRoom"],
        tips: ["Mention specific SG-accessible travel destinations for relatability", "Show the folded size compared to common objects for scale"],
      },
    ],
    hookLines: [
      '"One charger. Three devices. Zero cables. My desk has never looked this clean.|||一个充电器。三台设备。零线缆。我的桌面从没这么整洁过。"',
      '"I replaced 3 chargers with this one foldable stand from Anker — best travel purchase ever.|||我用 Anker 这个可折叠充电座替代了 3 个充电器——史上最佳旅行购物。"',
      '"The desk upgrade every Apple user in Singapore needs to see.|||每个新加坡 Apple 用户都需要看的桌面升级。"',
      '"S$XX for a charger? Here is why this Anker MagGo is actually worth it.|||S$XX 买一个充电器？为什么这个 Anker MagGo 真的值。"',
    ],
    titleDirections: [
      "Anker MagGo 3-in-1: The Last Charging Station You'll Ever Need|||Anker MagGo 三合一：你需要的最后一个充电站",
      "Desk Setup Transformation: Before vs After with Anker MagGo|||桌面改造前后对比：Anker MagGo 出品",
      "Best Travel Charger for Apple Users: Anker MagGo Review|||Apple 用户最佳旅行充电器：Anker MagGo 评测",
      "I Replaced 3 Chargers with 1: Anker MagGo Honest Review|||我用 1 个替代了 3 个充电器：Anker MagGo 真实评测",
    ],
    scriptStructures: [
      {
        format: "The Transformation Reel",
        duration: "30-45s|||30-45秒",
        flow: [
          "0-3s: Hook — messy cables close-up, frustrated face.|||0-3秒：钩子——线材乱糟糟特写，崩溃表情。",
          "3-8s: The problem — three devices, three cables, constant mess.|||3-8秒：问题——三台设备、三根线、永远乱糟糟。",
          "8-15s: Product reveal — unbox MagGo, show foldable design.|||8-15秒：产品揭晓——开箱 MagGo，展示可折叠设计。",
          "15-25s: Setup + charge demo — place all 3 devices, satisfying MagSafe snap.|||15-25秒：安装+充电演示——放上 3 台设备，MagSafe 咔嗒超解压。",
          "25-35s: After reveal — clean desk wide shot, all charging, zero cables.|||25-35秒：After 揭示——整洁桌面全景，全在充电，零线缆。",
          "35-45s: CTA — 'Link in bio. Clean up your desk tonight.'|||35-45秒：CTA——「链接在 bio。今晚就给你的桌面升级。」",
        ],
        notes: "The before/after contrast is the key emotional payoff. Good lighting is essential — film near a window. The MagSafe snap is ASMR-worthy.|||前后对比是核心情感 payoff。光线至关重要——靠窗拍。MagSafe 咔嗒声自带 ASMR 属性。",
      },
    ],
    ctaSuggestions: [
      {
        type: "click-link",
        text: '"Linked in bio — one charger for everything. Your desk (and your travel bag) will thank you.|||链接在 bio——一个充电器充所有。你的桌面（和旅行包）会感谢你。"',
        context: "After transformation content. The dual appeal of desk + travel widens the purchase motivation.|||放在改造内容之后。桌面+旅行的双场景吸引力扩大了购买动机。",
      },
    ],
    bestFormatRecs: [
      "Desk Setup Transformation — strongest visual impact, highest save rate|||桌面改造——最强视觉冲击，最高收藏率",
      "Travel Nightstand — best for travel niche audience expansion|||旅行床头柜——最好用于触达旅行赛道受众",
    ],
    growthVsConversion:
      "This product is conversion-first with strong growth potential through visual transformation content. The before/after is universally satisfying — even non-Apple users enjoy watching cable chaos become order. Strategy: post 2-3 transformation videos targeting different scenarios (desk, nightstand, travel). The clean aesthetic drives saves (viewers save for future room makeover inspiration). Conversion: the audience that saves is the audience that buys — when they're ready to upgrade their setup, your affiliate link is already in their saved collection.|||这款产品转化优先，同时通过视觉转变内容有强大的涨粉潜力。前后对比天生让人满足——即使非 Apple 用户也爱看线材混乱变秩序。策略：发 2-3 条不同场景的改造视频（桌面、床头柜、旅行）。整洁美学驱动收藏（观众收藏作为未来房间改造灵感）。转化：收藏的受众就是购买的受众——当他们准备升级配置时，你的分销链接已经在他们的收藏夹里了。",
    brandCollabAngle:
      "Anker's MagGo line is a premium product series with higher brand marketing budgets. The aesthetic, desk-setup-focused content is especially valued by Anker's marketing team because it positions the product as a lifestyle upgrade, not just a utility. When pitching: showcase your desk/home content aesthetic. The MagGo is often bundled with other Anker desktop products (USB-C hub, cable organisers) — propose a 'complete desk upgrade' package featuring 2-3 Anker products. Collab rates: S$300-S$700 per dedicated post.|||Anker 的 MagGo 线是高端产品系列，品牌营销预算更高。美学导向的桌面布置内容尤其受 Anker 市场团队青睐，因为它将产品定位为生活方式升级而非单纯工具。Pitch 时展示你的桌面/家居内容美学。MagGo 经常跟其他 Anker 桌面产品（USB-C Hub、线材收纳）搭配——可以提案一个「完整桌面升级」套餐，包含 2-3 个 Anker 产品。合作价格：S$300-S$700/条专属内容。",
    whatToAvoid: [
      "Showing the MagGo with a non-MagSafe phone case — it won't attach; clarify case requirements|||展示 MagGo 时用非 MagSafe 手机壳——吸不上；要说明手机壳要求",
      "Not clarifying which iPhone models are compatible — causes frustration and returns|||不说明哪些 iPhone 型号兼容——导致挫败感和退货",
      "Overselling charging speed — wireless is slower than wired; set honest expectations|||夸大充电速度——无线比有线慢；设诚实预期",
    ],
    complianceNotes:
      "Anker MagGo uses Apple-certified MagSafe technology. The 'Made for MagSafe' certification ensures compatibility and safety standards. In Singapore, the product is distributed through Anker's official channels with local warranty. For sponsored content, disclose partnership per ASAS guidelines.|||Anker MagGo 使用 Apple 认证的 MagSafe 技术。「Made for MagSafe」认证确保兼容性和安全标准。在新加坡，产品通过 Anker 官方渠道分销，享有本地保修。赞助内容按 ASAS 指南披露合作关系。",
    globalHashtags: ["#AnkerSG", "#MagGo", "#DeskSetupSG", "#SGTikTok", "#WirelessCharging"],
    trilingualName: {
      en: "Anker MagGo 3-in-1 Charging Station",
      zh: "Anker MagGo 三合一无线充电站",
      ms: "Anker MagGo 3-dalam-1 Stesen Pengecasan",
    },
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
