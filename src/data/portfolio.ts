export interface CaseStudy {
  id: string;
  tag: string;
  category: string;
  type: 'Organic' | 'Paid + Organic';
  title: string;
  client: string;
  format: string;
  coverImage: string;
  igUrl: string;
  headlineStat: { value: string; label: string };
  metrics: { value: string; label: string }[];
  audienceBars: { label: string; value: number }[];
  challenge: string;
  strategy: string[];
  takeaway: string;
}

export const siteConfig = {
  name: 'Ken Liu',
  chineseBrand: '都市遊魂 · City Travel Dreamer',
  role: 'Social Content Strategist & Creator',
  location: 'Hong Kong · Asia-Pacific',
  email: 'citytraveldreamer@gmail.com',
  instagramUrl: 'https://instagram.com/citytraveldreamer',
  instagramHandle: '@citytraveldreamer',
  youtubeUrl: 'https://www.youtube.com/@citytraveldreamer', // 請換成你實際的 YouTube 連結
  blogUrl: 'https://new.citytraveldreamer.com',
  // 更新好 LinkedIn 後再把網址貼在這裡；留空時頁面會自動隱藏按鈕
  linkedinUrl: 'https://www.linkedin.com/in/kenliuhk/',
  // 把新版 PDF 放進 Astro 的 public/downloads/ 資料夾即可一鍵下載
  portfolioPdfUrl: '/downloads/Ken-Liu-Portfolio-2027.pdf',
  mediaKitPdfUrl: '/downloads/Ken-Liu-Media-Kit-2027.pdf',
  portraitImage: '/images/ken-portrait.jpg',
};

export const heroStats = [
  { value: '234.6K+', label: '90-Day IG Views (+15.3% QoQ)' },
  { value: '8.6x', label: 'Sustained Baseline Reach Lift' },
  { value: '97.3%', label: 'Peak Non-Follower Discovery' },
  { value: '100+', label: 'Global & Local Brand Collabs' },
];

export const brandPillars = [
  {
    category: 'Tourism Boards & Airlines',
    brands: ['JNTO (Japan)', 'Macau Tourism', 'Hong Kong Airlines', 'HK Express'],
  },
  {
    category: 'Hotels & Hospitality',
    brands: ['EAST Hong Kong', 'Mondrian Hong Kong', 'Cordis Hong Kong', 'Sheraton Hong Kong'],
  },
  {
    category: 'Arts, Culture & Institutions',
    brands: [
      'Swire Properties (ArtisTree)',
      'HKTDC (DesignInspire)',
      'HKADC (Island South)',
      'The Mills',
      'EKCC',
    ],
  },
  {
    category: 'F&B, Wine & Spirits',
    brands: ['Penfolds', 'The Singleton', 'Epicurean Group (The Peak Lookout · Jimmy’s Kitchen)'],
  },
];

export const caseStudies: CaseStudy[] = [
  {
    id: 'artistree',
    tag: '01 · Arts & Culture',
    category: 'Arts & Culture',
    type: 'Organic',
    title: 'Turning an Art Exhibition into a 115K+ Organic Story',
    client: 'Swire Properties · ArtisTree (Coco Capitán)',
    format: '13-Slide Editorial Carousel · $0 Ad Spend',
    coverImage: '/images/case-artistree.png',
    igUrl: 'https://www.instagram.com/p/DWJfIWeAfSY/', // 請換成該帖文實際網址
    headlineStat: { value: '115K+', label: 'Organic Views' },
    metrics: [
      { value: '5.6K', label: 'Likes' },
      { value: '4.0K', label: 'Shares' },
      { value: '2.1K', label: 'Saves' },
      { value: '405', label: 'Comments' },
    ],
    audienceBars: [
      { label: 'Non-Follower Discovery', value: 97.3 },
      { label: 'Hong Kong Audience', value: 91.5 },
      { label: 'Aged 25–44 (Core Spenders)', value: 74.7 },
      { label: 'Female Audience', value: 70.3 },
    ],
    challenge:
      'Translate a multi-venue contemporary art exhibition across ArtisTree and One Island East 67/F into an accessible, high-retention narrative for busy Hong Kong urbanites.',
    strategy: [
      'Opened with a curiosity-gap question hook ("Would you take home a stranger’s memory?") instead of a generic event announcement.',
      'Structured 13 slides into 3 cinematic acts with deliberate dark-to-light visual pacing to maximize swipe completion.',
      'Closed with a saveable practical info card + Comment-to-DM trigger (comment "平靜" to unlock an unseen slide).',
    ],
    takeaway:
      'Proves that editorial storytelling can organically re-target a 10-year legacy account directly into Hong Kong’s 25–44 arts demographic.',
  },
  {
    id: 'the-peak',
    tag: '02 · Travel & DM Funnel',
    category: 'Travel & Heritage',
    type: 'Organic',
    title: '95.6K Views & 1.1K Automated DM Leads on The Peak',
    client: 'Editorial Destination Guide · The Peak Hong Kong',
    format: '17-Slide Magazine Guide + Comment-to-DM · $0 Ad Spend',
    coverImage: '/images/case-peak.png',
    igUrl: 'https://www.instagram.com/p/DcJJmkfgRMQ/', // 請換成該帖文實際網址
    headlineStat: { value: '1.1K', label: 'DM Funnel Comments' },
    metrics: [
      { value: '95.6K', label: 'Organic Views' },
      { value: '8.9K', label: 'Likes' },
      { value: '4.8K', label: 'Shares' },
      { value: '2.8K', label: 'Saves' },
    ],
    audienceBars: [
      { label: 'Non-Follower Discovery', value: 95.4 },
      { label: 'Hong Kong Audience', value: 81.0 },
      { label: 'Aged 18–44 Combined', value: 74.8 },
      { label: '18–24 Audience (8x Lift vs Base)', value: 20.3 },
    ],
    challenge:
      'Reinvent Hong Kong’s most over-photographed landmark into a fresh, high-share route even in overcast, foggy weather.',
    strategy: [
      'Deployed a Slide-2 split-screen contrast hook (Crowded Lion’s Pavilion vs. Empty Secret Garden) to stop mid-scroll drop-off.',
      'Turned misty weather into a moody editorial color grade while weaving in Grade-1 heritage landmarks and soft F&B spotlights (The Peak Lookout).',
      'Engineered a 3-tier Comment-to-DM funnel ("山頂") routing 1.1K leads into a custom Astro web guide equipped with an interactive Google Maps route, contextual booking cards, and an internal cross-sell CTA driving readers straight to partner restaurant The Peak Lookout.',
    ],
    takeaway:
      'Demonstrates true end-to-end conversion architecture—bridging viral Instagram discovery into owned SEO media, partner restaurant cross-selling, and high-intent ticket/hotel clicks.',
  },
  {
    id: 'ramen',
    tag: '03 · F&B Share Engine',
    category: 'F&B Storytelling',
    type: 'Organic',
    title: 'When Shares Outnumber Likes by 1.53x in Central F&B',
    client: 'Ramen Cubism 立体派 · Central, Hong Kong',
    format: '12-Slide F&B Editorial Carousel · $0 Ad Spend',
    coverImage: '/images/case-ramen.png',
    igUrl: 'https://www.instagram.com/p/DfeV_bmgbQB/', // 請換成該帖文實際網址
    headlineStat: { value: '1.53x', label: 'Share-to-Like Ratio' },
    metrics: [
      { value: '14.0K', label: 'Organic Views' },
      { value: '394', label: 'Shares' },
      { value: '258', label: 'Likes' },
      { value: '199', label: 'Saves' },
    ],
    audienceBars: [
      { label: 'Aged 25–44 (Central Diners)', value: 76.9 },
      { label: 'Non-Follower Discovery', value: 76.4 },
      { label: 'Hong Kong Audience', value: 74.4 },
      { label: 'Male Audience', value: 60.2 },
    ],
    challenge:
      'Break through saturated Hong Kong foodie feeds where standard dish photos generate passive likes but rarely trigger real dining plans.',
    strategy: [
      'Hooked with a compelling chef backstory ("2-hour TV challenge limited edition") to spark peer-to-peer curiosity.',
      'Executed a repeatable 4-Beat F&B Module: Chef Craft → Torch/Foam Sensory Action → Hero Dish → "Insider Way to Eat" guide.',
      'Paired two contrasting bowls + high-margin side dishes and ended with a restaurant address card + Comment-to-DM web review funnel.',
    ],
    takeaway:
      'In modern Instagram algorithms, Shares > Likes is the strongest signal of real-world dining intent—people literally DM the post to invite friends.',
  },
  {
    id: 'designinspire',
    tag: '04 · <48h Paid Carousel',
    category: 'Paid Ads Creative',
    type: 'Paid + Organic',
    title: '49.9K Views & 816 Link Taps in Under 48 Hours for HKTDC',
    client: 'HKTDC · DesignInspire Exhibition',
    format: '10-Slide Client-Boosted Carousel · <48h Live Window',
    coverImage: '/images/case-designinspire.png',
    igUrl: 'https://www.instagram.com/p/Df8yo78CDAA/', // 記得換成該帖文實際網址
    headlineStat: { value: '816', label: 'Link Taps in <48h' },
    metrics: [
      { value: '49.9K', label: 'Views (<48h)' },
      { value: '33.3K', label: 'Unique Viewers' },
      { value: '876', label: 'Interactions' },
      { value: '377', label: 'Shares & Saves' },
    ],
    audienceBars: [
      { label: 'Non-Follower Interactions', value: 91.2 },
      { label: 'Female Audience', value: 62.2 },
      { label: 'Mid-to-Late Slide Like Share', value: 47.8 },
    ],
    challenge:
      'Following statutory client approval workflows, the post went live midway through a 3-day exhibition (Nov 20, 1:00 PM)—leaving under 48 hours to showcase 4+ curated zones and drive free visitor registrations.',
    strategy: [
      'Distilled a complex institutional brief (ABITO/HK, atelier oï, Cabinets of Wonders, House of Lumière & Boutique) into a cohesive 10-slide magazine tour without reading like a press release.',
      'Alternated moody full-bleed visuals with 50/50 split-screen contrasts (e.g., Italian archives vs. HK neon) to sustain swipe depth on cold ad traffic—nearly half of all likes occurred on Slide 2+.',
      'Closed with an urgency-driven visual CTA (a flip-clock reading "NOW" paired with scannable venue & free-entry details), generating 816 external link taps (~2.45% click-to-viewer rate) in less than two days.',
    ],
    takeaway:
      'Demonstrates the ability to navigate formal corporate approval cycles while delivering high-velocity, ad-ready creatives that convert under ultra-tight event windows.',
  },
  {
    id: 'ekcc',
    tag: '05 · Paid Reel Sprint',
    category: 'Short-Form Video',
    type: 'Paid + Organic',
    title: 'Ad-Ready Immersive Reel for a 5-Day Ticket Sprint',
    client: 'East Kowloon Cultural Centre (EKCC) · Follow the Signs',
    format: '58s Sound-Off-Friendly Reel · Client Paid Ads',
    coverImage: '/images/case-ekcc.jpg',
    igUrl: 'https://www.instagram.com/reel/Dg_364Ev0jq/', // 請換成該帖文實際網址
    headlineStat: { value: '256', label: 'Organic Shares on Ad' },
    metrics: [
      { value: '18.7K', label: '5-Day Views' },
      { value: '395', label: 'Likes' },
      { value: '74', label: 'Saves' },
      { value: '94.3%', label: 'HK & Macau' },
    ],
    audienceBars: [
      { label: 'Hong Kong & Macau Combined', value: 94.3 },
      { label: 'Aged 18–44 Core Ticket Buyers', value: 92.2 },
      { label: 'Aged 18–34 (Young Arts Crowd)', value: 75.9 },
      { label: 'Female Audience', value: 54.5 },
    ],
    challenge:
      'Drive urgency and ticket interest for an experimental immersive performance within an ultra-tight 5-day promotional window.',
    strategy: [
      'Engineered a sound-off-friendly Reel with on-camera first-person entry and bold editorial typography matching the carousel brand system.',
      'Translated avant-garde performance art into relatable pop-culture language ("urban NPCs") to reduce audience friction.',
      'Closed with a scarcity-driven conversion end card ("Final 3 Shows", $180 ticket price, plus free lobby exhibition info).',
    ],
    takeaway:
      'Shows versatility across formats—delivering short-form video creatives that multiply client ad spend through organic peer sharing.',
  },
];

export const methodologySteps = [
  {
    step: '01',
    title: 'The Scroll-Stopping Hook',
    desc: 'Curiosity questions, visual split-screen contrasts, or insider angles engineered specifically for the first 1.5 seconds of attention.',
  },
  {
    step: '02',
    title: 'Editorial Pacing & Design System',
    desc: 'Magazine-grade typography, intentional light-to-dark rhythm, and multi-act story arcs that pull audiences to Slide 12+ or 100% Reel retention.',
  },
  {
    step: '03',
    title: 'Automated Conversion & Owned Media Loop',
    desc: 'Saveable utility cards and Comment-to-DM workflows that route social attention directly into fast, SEO-ready editorial guides with structured booking cards, custom maps, and partner cross-sells.',
  },
];

export const mediaKitMetrics = {
  followers: '13.5K+',
  views90d: '234.6K+',
  viewers90d: '76.3K+',
  reachLeverage: '~17x',
  ageCore: '83.0% Aged 25–54',
  demographics: [
    { label: 'Age 35–44', value: 35.0 },
    { label: 'Age 25–34', value: 26.7 },
    { label: 'Age 45–54', value: 21.3 },
  ],
  markets: [
    { label: 'Hong Kong', value: 37.7 },
    { label: 'Taiwan', value: 13.1 },
    { label: 'Japan', value: 5.5 },
  ],
  gender: { men: 54.7, women: 45.3 },
  languages: 'Chinese 48.1% · English 27.4% · Japanese 5.5%',
};

export const serviceTracks = [
  {
    badge: 'Track A · For Brand Official Accounts',
    title: 'Social Content Strategy & Production',
    subtitle:
      'End-to-end content architecture and execution for brands that want magazine-grade visuals and measurable organic performance—built by a strategist who actually shoots, designs, and codes.',
    items: [
      {
        name: 'IG Content Audit & Growth Blueprint (One-Off)',
        detail:
          'Deep-dive audit of your current account gaps, audience targeting, visual system, hook bank, and a practical 90-day content roadmap.',
      },
      {
        name: 'Monthly Editorial Content Retainer (Ongoing)',
        detail:
          'Full production for your brand’s Instagram—research, photography/videography, magazine carousel layouts, ad-ready Reels, copywriting, and monthly insights review.',
      },
      {
        name: 'Comment-to-DM Funnel Setup (Add-On / Project)',
        detail:
          'Design high-converting end cards and automated DM journeys to route organic attention directly to reservations, menus, event tickets, or your website.',
      },
    ],
    note: 'Scope clarity: Focuses purely on strategy, creative production & DM funnels. Paid media buying and daily customer-service inbox management remain with your internal team or media agency.',
  },
  {
    badge: 'Track B · For PR & Campaign Exposure',
    title: 'Creator & Brand Partnerships',
    subtitle:
      'Authentic storytelling published on @citytraveldreamer (都市遊魂), reaching Hong Kong & Asia-Pacific’s high-spending travel, F&B, and arts & culture audience.',
    items: [
      {
        name: 'Editorial IG Carousels & Ad-Ready Reels',
        detail:
          'High-share visual storytelling engineered for non-follower discovery, with optional Partnership Ads whitelisting for paid amplification.',
      },
      {
        name: 'Campaign Hosting & Commercial Photography',
        detail:
          'Charismatic on-camera hosting for tourism boards, spirits, hotels, and cultural venues, plus ambient F&B and architectural photography.',
      },
      {
        name: 'Long-Form SEO Feature & YouTube Video',
        detail:
          'Evergreen search-optimized editorial features on citytraveldreamer.com and high-retention travel documentaries.',
      },
    ],
    note: 'Also available for select NGO & cultural impact collaborations (past partners include Voltra & Hong Chi Association).',
  },
];
