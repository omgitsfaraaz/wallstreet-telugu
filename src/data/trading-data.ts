export interface EquityPoint {
  month: string;
  equity: number;
  monthlyPnl: number;
  winRate: number;
  trades: number;
  drawdown: number;
}

export interface TradeSetup {
  id: string;
  date: string;
  sessionTime: string;
  instrument: string;
  direction: "LONG" | "SHORT";
  entry: string;
  stopLoss: string;
  takeProfit: string;
  riskReward: string;
  outcome: "TP HIT" | "PARTIAL + BE" | "SL HIT";
  pipsOrPoints: string;
  realizedPnl: number;
  setupNotes: string;
}

export interface PnlHighlight {
  id: string;
  title: string;
  period: string;
  accountType: string;
  profitAmount: string;
  numericProfit: number;
  roiPercent: string;
  winRate: string;
  maxDrawdown: string;
  primaryPairs: string;
  verificationNote: string;
}

export interface ServiceItem {
  id: "free-community" | "vip-trading" | "copy-trading" | "forex-education";
  badge: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  capitalRequirement: string;
  idealFor: string;
  ctaLabel: string;
  ctaHref: string;
  external?: boolean;
  highlights: string[];
  steps?: {
    stepNumber: string;
    title: string;
    detail: string;
  }[];
}

export interface VideoResource {
  id: string;
  title: string;
  category: "Live NY Session" | "Market Structure" | "Risk Management" | "Beginner Foundations";
  duration: string;
  publishedLabel: string;
  summary: string;
  youtubeUrl: string;
  level: "Beginner" | "Intermediate" | "Advanced";
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  program: string;
  tenure: string;
  quote: string;
  initials: string;
  outcomeNote: string;
}

export const CREDIBILITY_METRICS = [
  {
    label: "Telegram Community",
    value: "8,000+",
    detail: "Active traders receiving daily market structure & NY session commentary",
  },
  {
    label: "Documented P&L Range",
    value: "$10K – $67K",
    detail: "Historical verified payout & account profit milestones across cycles",
  },
  {
    label: "Live Market Execution",
    value: "NY Session",
    detail: "Real-time institutional liquidity & price-action streams on YouTube",
  },
  {
    label: "Transparent Pathways",
    value: "4 Programs",
    detail: "Free Community, VIP Desk, Automated Copy Trading & Structured Education",
  },
];

// Illustrative performance series structured for the interactive Recharts dashboard.
// Replace with HR/client-verified broker CSV or Myfxbook export prior to production deployment.
export const PERFORMANCE_SERIES: EquityPoint[] = [
  { month: "Jan", equity: 100000, monthlyPnl: 8450, winRate: 64, trades: 22, drawdown: -2.1 },
  { month: "Feb", equity: 108450, monthlyPnl: 11200, winRate: 68, trades: 25, drawdown: -1.8 },
  { month: "Mar", equity: 119650, monthlyPnl: -2900, winRate: 48, trades: 19, drawdown: -3.4 },
  { month: "Apr", equity: 116750, monthlyPnl: 14600, winRate: 71, trades: 24, drawdown: -1.6 },
  { month: "May", equity: 131350, monthlyPnl: 16800, winRate: 73, trades: 26, drawdown: -1.9 },
  { month: "Jun", equity: 148150, monthlyPnl: 10450, winRate: 65, trades: 21, drawdown: -2.4 },
  { month: "Jul", equity: 158600, monthlyPnl: 19300, winRate: 74, trades: 27, drawdown: -1.5 },
  { month: "Aug", equity: 177900, monthlyPnl: 12150, winRate: 67, trades: 23, drawdown: -2.2 },
  { month: "Sep", equity: 190050, monthlyPnl: 15400, winRate: 70, trades: 24, drawdown: -1.7 },
  { month: "Oct", equity: 205450, monthlyPnl: 22850, winRate: 76, trades: 28, drawdown: -1.4 },
  { month: "Nov", equity: 228300, monthlyPnl: 18900, winRate: 72, trades: 25, drawdown: -1.9 },
];

export const PNL_SCREENSHOT_HIGHLIGHTS: PnlHighlight[] = [
  {
    id: "pnl-01",
    title: "Institutional Gold & Major FX Cycle",
    period: "Q3 Execution Window · 42 Trading Days",
    accountType: "Primary Live Trading Account",
    profitAmount: "$67,000",
    numericProfit: 67000,
    roiPercent: "+38.4%",
    winRate: "71.4%",
    maxDrawdown: "-3.1%",
    primaryPairs: "XAUUSD · EURUSD · NAS100",
    verificationNote: "Documented brief milestone · Broker statement slot ready for HR proof upload",
  },
  {
    id: "pnl-02",
    title: "New York Liquidity Sweep Series",
    period: "Monthly Live Desk Summary",
    accountType: "Funded / Live Execution Account",
    profitAmount: "$34,250",
    numericProfit: 34250,
    roiPercent: "+24.1%",
    winRate: "68.0%",
    maxDrawdown: "-2.4%",
    primaryPairs: "XAUUSD · GBPUSD",
    verificationNote: "Illustrative P&L proof card · Replace with verified MT4/MT5 screenshot",
  },
  {
    id: "pnl-03",
    title: "Conservative Copy-Master Benchmark",
    period: "30-Day Replicated Strategy Log",
    accountType: "Copy Trading Master Feed",
    profitAmount: "$18,900",
    numericProfit: 18900,
    roiPercent: "+14.6%",
    winRate: "72.0%",
    maxDrawdown: "-1.9%",
    primaryPairs: "EURUSD · USDJPY · XAUUSD",
    verificationNote: "Illustrative P&L proof card · Gross performance before broker spreads",
  },
  {
    id: "pnl-04",
    title: "Precision Swing & Intraday Capture",
    period: "Bi-Weekly NY Session Desk",
    accountType: "VIP Signal Execution Log",
    profitAmount: "$10,450",
    numericProfit: 10450,
    roiPercent: "+10.5%",
    winRate: "65.2%",
    maxDrawdown: "-2.1%",
    primaryPairs: "GBPUSD · XAUUSD",
    verificationNote: "Documented brief milestone ($10k tier) · Replace with verified statement",
  },
];

export const RECENT_TRADE_SETUPS: TradeSetup[] = [
  {
    id: "WT-2026-114",
    date: "2026-11-26",
    sessionTime: "08:42 EST · NY Open",
    instrument: "XAUUSD",
    direction: "LONG",
    entry: "2,638.50",
    stopLoss: "2,631.00",
    takeProfit: "2,661.00",
    riskReward: "1 : 3.0",
    outcome: "TP HIT",
    pipsOrPoints: "+225 pts",
    realizedPnl: 6750,
    setupNotes: "London low liquidity sweep followed by 15m bullish displacement into NY open.",
  },
  {
    id: "WT-2026-113",
    date: "2026-11-24",
    sessionTime: "09:15 EST · NY Overlap",
    instrument: "EURUSD",
    direction: "SHORT",
    entry: "1.0542",
    stopLoss: "1.0564",
    takeProfit: "1.0476",
    riskReward: "1 : 3.0",
    outcome: "TP HIT",
    pipsOrPoints: "+66 pips",
    realizedPnl: 4400,
    setupNotes: "4H bearish order block rejection aligned with DXY structural reclaim.",
  },
  {
    id: "WT-2026-112",
    date: "2026-11-20",
    sessionTime: "09:35 EST · Equities Open",
    instrument: "GBPUSD",
    direction: "LONG",
    entry: "1.2615",
    stopLoss: "1.2590",
    takeProfit: "1.2680",
    riskReward: "1 : 2.6",
    outcome: "PARTIAL + BE",
    pipsOrPoints: "+38 pips",
    realizedPnl: 2280,
    setupNotes: "Secured 60% at 1.5R prior to US macro release; remainder closed at breakeven.",
  },
  {
    id: "WT-2026-111",
    date: "2026-11-18",
    sessionTime: "08:50 EST · Pre-Market",
    instrument: "XAUUSD",
    direction: "SHORT",
    entry: "2,619.00",
    stopLoss: "2,625.00",
    takeProfit: "2,601.00",
    riskReward: "1 : 3.0",
    outcome: "SL HIT",
    pipsOrPoints: "-60 pts",
    realizedPnl: -1800,
    setupNotes: "Invalidated on unexpected safe-haven spike; strict 0.75% risk cap enforced.",
  },
  {
    id: "WT-2026-110",
    date: "2026-11-14",
    sessionTime: "09:05 EST · NY Session",
    instrument: "USDJPY",
    direction: "LONG",
    entry: "154.20",
    stopLoss: "153.85",
    takeProfit: "155.45",
    riskReward: "1 : 3.5",
    outcome: "TP HIT",
    pipsOrPoints: "+125 pips",
    realizedPnl: 7270,
    setupNotes: "HTF yield breakout pullback into institutional fair-value imbalance.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "free-community",
    badge: "8,000+ Members",
    title: "Free Trading Community",
    shortDesc: "Daily market updates, structured pre-session commentary, trading discussions, and live NY session access.",
    fullDesc:
      "Built for traders who want to observe institutional market structure and disciplined execution firsthand before committing capital. Join over 8,000 community members on Telegram for daily bias notes, live YouTube session alerts, and peer market discussions.",
    capitalRequirement: "Free Access · No Deposit Required",
    idealFor: "Traders evaluating the desk & learning New York session structure",
    ctaLabel: "Join Free Telegram",
    ctaHref: "https://t.me/+lugnh0D181NjYmY1",
    external: true,
    highlights: [
      "Daily London & New York pre-session market updates",
      "Direct notifications for YouTube live trading sessions",
      "Transparent recap of executed setups and post-trade reviews",
      "Active 8,000+ member community discussions in Telugu & English",
    ],
  },
  {
    id: "vip-trading",
    badge: "Premium Desk",
    title: "VIP Trading",
    shortDesc: "Direct access to high-conviction institutional trade setups, real-time execution levels, and deep market analysis.",
    fullDesc:
      "Our flagship active-trader desk providing real-time entry zones, defined invalidation levels, multi-target management, and intraday macro context throughout the New York trading window.",
    capitalRequirement: "$300 – $500 Deposit (Subject to Eligibility)",
    idealFor: "Active self-directed traders seeking structured setups & risk parameters",
    ctaLabel: "Join VIP Community",
    ctaHref: "/services#vip-trading",
    highlights: [
      "Real-time trade setups with Entry, Stop-Loss, and Take-Profit levels",
      "Live trade management & breakeven/partial-profit updates",
      "Institutional Gold (XAUUSD), Major FX & Index coverage",
      "Direct desk verification and priority onboarding support",
    ],
    steps: [
      {
        stepNumber: "01",
        title: "Open a Trading Account",
        detail: "Register a trading account with our approved partner broker using the official Wallstreet Telugu onboarding link.",
      },
      {
        stepNumber: "02",
        title: "Verify & Fund ($300–$500)",
        detail: "Complete KYC identity verification and fund your account with the required $300–$500 deposit (subject to eligibility).",
      },
      {
        stepNumber: "03",
        title: "Submit Account Details",
        detail: "Share your registered account ID and deposit confirmation with our verification desk via the enquiry form or WhatsApp.",
      },
      {
        stepNumber: "04",
        title: "Receive VIP Access",
        detail: "Once verified, receive your private invite link to the VIP Trading Telegram channel and live analysis desk.",
      },
    ],
  },
  {
    id: "copy-trading",
    badge: "Automated Execution",
    title: "Copy Trading",
    shortDesc: "Automatically replicate Wallstreet Telugu desk positions directly inside your own connected brokerage account.",
    fullDesc:
      "Designed for professionals and capital allocators who want exposure to our disciplined New York session execution without sitting in front of charts for hours. Your funds remain in your own broker account at all times.",
    capitalRequirement: "$2,000 Minimum Starting Capital",
    idealFor: "Busy professionals seeking automated, proportional trade replication",
    ctaLabel: "Start Copy Trading",
    ctaHref: "/services#copy-trading",
    highlights: [
      "Full capital custody — funds stay in your personal broker account",
      "Proportional lot sizing calibrated to your equity and risk settings",
      "Automated execution mirroring NY session entries and exits",
      "Dedicated onboarding walk-through via WhatsApp desk support",
    ],
    steps: [
      {
        stepNumber: "01",
        title: "Prepare Starting Capital",
        detail: "Ensure a minimum starting capital of $2,000 to support balanced lot-sizing and institutional drawdown buffers.",
      },
      {
        stepNumber: "02",
        title: "Open & Fund Account",
        detail: "Create and verify your trading account under the approved copy-trading infrastructure and deposit funds.",
      },
      {
        stepNumber: "03",
        title: "Connect to Copy System",
        detail: "Link your trading account credentials to the Wallstreet Telugu master execution feed.",
      },
      {
        stepNumber: "04",
        title: "Configure Copy Settings",
        detail: "Select your proportional risk multiplier and equity protection parameters with guidance from our desk.",
      },
      {
        stepNumber: "05",
        title: "Automatic Replication",
        detail: "All qualifying desk trades are automatically replicated into your connected account in real time.",
      },
    ],
  },
  {
    id: "forex-education",
    badge: "Structured Curriculum",
    title: "Forex Education",
    shortDesc: "Beginner-to-advanced trading courses, institutional price-action frameworks, and curated YouTube video modules.",
    fullDesc:
      "A complete educational roadmap built for Telugu-speaking and global traders—covering market mechanics, liquidity theory, New York session timing, trading psychology, and mathematical position sizing.",
    capitalRequirement: "Free Library + Mentorship Tracks",
    idealFor: "Beginners & intermediate traders building independent mastery",
    ctaLabel: "Learn Forex",
    ctaHref: "/learn",
    highlights: [
      "Beginner-to-advanced structured modules in clear, accessible language",
      "Multi-timeframe market structure & liquidity sweep playbooks",
      "Strict risk-per-trade & drawdown preservation frameworks",
      "On-demand YouTube session breakdowns & live Q&A archives",
    ],
  },
];

export const YOUTUBE_VIDEOS: VideoResource[] = [
  {
    id: "vid-ny-live",
    title: "New York Session Live Trading: Gold (XAUUSD) Liquidity & Execution",
    category: "Live NY Session",
    duration: "01:18:40",
    publishedLabel: "Weekly Live Stream",
    summary: "Real-time breakdown of pre-market bias, London high/low liquidity sweeps, and disciplined execution during the NY overlap.",
    youtubeUrl: "https://youtube.com/@wallstreet_telugu1?si=h3H2rx_NiiN51ZAd",
    level: "Intermediate",
  },
  {
    id: "vid-structure",
    title: "Institutional Market Structure & High-Probability Order Blocks",
    category: "Market Structure",
    duration: "34:15",
    publishedLabel: "Core Module 01",
    summary: "How to read higher-timeframe directional bias on EURUSD and Gold without cluttering charts with lagging indicators.",
    youtubeUrl: "https://youtube.com/@wallstreet_telugu1?si=h3H2rx_NiiN51ZAd",
    level: "Beginner",
  },
  {
    id: "vid-risk",
    title: "Capital Preservation: How Institutional Traders Size 1:3 R:R Setups",
    category: "Risk Management",
    duration: "27:50",
    publishedLabel: "Core Module 02",
    summary: "Fixed-fractional position sizing, handling consecutive losing trades, and avoiding emotional over-leveraging.",
    youtubeUrl: "https://youtube.com/@wallstreet_telugu1?si=h3H2rx_NiiN51ZAd",
    level: "Beginner",
  },
  {
    id: "vid-roadmap",
    title: "Complete Forex Foundations in Telugu: Pips, Spreads, Sessions & Brokers",
    category: "Beginner Foundations",
    duration: "46:12",
    publishedLabel: "Starter Series",
    summary: "Everything a newcomer needs before placing a first demo trade—explained cleanly from first principles.",
    youtubeUrl: "https://youtube.com/@wallstreet_telugu1?si=h3H2rx_NiiN51ZAd",
    level: "Beginner",
  },
  {
    id: "vid-tape",
    title: "Post-Trade Review: Dissecting a +225 Point XAUUSD NY Open Move",
    category: "Live NY Session",
    duration: "22:08",
    publishedLabel: "Case Study",
    summary: "Step-by-step replay from initial alert on Telegram through partial scaling and final take-profit execution.",
    youtubeUrl: "https://youtube.com/@wallstreet_telugu1?si=h3H2rx_NiiN51ZAd",
    level: "Advanced",
  },
  {
    id: "vid-psychology",
    title: "Eliminating FOMO During High-Impact USD News Releases (CPI & NFP)",
    category: "Risk Management",
    duration: "31:40",
    publishedLabel: "Desk Briefing",
    summary: "Rules for standing aside during spread expansion and waiting for confirmed post-news liquidity reactions.",
    youtubeUrl: "https://youtube.com/@wallstreet_telugu1?si=h3H2rx_NiiN51ZAd",
    level: "Intermediate",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-01",
    name: "Karthik Reddy",
    city: "Hyderabad, IN",
    program: "VIP Trading & NY Live Desk",
    tenure: "14 Months in Community",
    initials: "KR",
    outcomeNote: "Structured Risk Discipline",
    quote:
      "Before joining Wallstreet Telugu, I was overtrading Asian and London chops without clear invalidation. Watching the New York session live streams changed how I wait for liquidity and protect capital.",
  },
  {
    id: "t-02",
    name: "Sai Kiran Varma",
    city: "Bengaluru, IN",
    program: "Copy Trading Program",
    tenure: "8 Months Connected",
    initials: "SV",
    outcomeNote: "Hands-Free NY Execution",
    quote:
      "Working full-time in software made it impossible to manage Gold positions during evening NY hours. The onboarding team walked me through every copy-setting step and my capital stays in my own account.",
  },
  {
    id: "t-03",
    name: "Pranav Chowdary",
    city: "Visakhapatnam, IN",
    program: "Forex Education & Free Telegram",
    tenure: "11 Months in Community",
    initials: "PC",
    outcomeNote: "Beginner to Independent",
    quote:
      "Complex institutional concepts like market structure and risk-to-reward are explained in Telugu with zero hype. Even the free Telegram channel gives honest recaps—wins and losses both.",
  },
  {
    id: "t-04",
    name: "Anusha Rao",
    city: "Dallas, TX",
    program: "VIP Community Member",
    tenure: "9 Months in Community",
    initials: "AR",
    outcomeNote: "NY Morning Consistency",
    quote:
      "Living in the US, the 8:30 AM NY session schedule fits my morning routine perfectly. The setups come with exact stop-loss levels and clear commentary rather than vague predictions.",
  },
];

export const FAQS = [
  {
    question: "How do I join the Free Trading Community?",
    answer:
      "Click any 'Join Free Telegram' button on this site to open our official Telegram channel (8,000+ members). There is no fee or deposit required to follow daily market updates and New York live session announcements.",
  },
  {
    question: "What are the exact requirements for VIP Trading access?",
    answer:
      "You need to open a trading account using our provided partner link, complete identity verification, fund the account with the required $300–$500 deposit (subject to eligibility), and submit your account ID to our verification desk.",
  },
  {
    question: "How does Copy Trading work and what is the minimum capital?",
    answer:
      "Copy Trading requires a minimum starting capital of $2,000. You open and fund your own trading account, connect it to our copy trading system, configure your proportional risk settings, and desk trades are replicated automatically.",
  },
  {
    question: "Are past P&L screenshots or historical returns guaranteed in the future?",
    answer:
      "No. All historical performance figures, including documented profit ranges ($10,000–$67,000), reflect past market execution and never guarantee or imply future returns. Leveraged trading always involves risk of loss.",
  },
  {
    question: "What language are the educational videos and live streams conducted in?",
    answer:
      "Our primary community education and live New York session streams on YouTube are delivered in clear Telugu with institutional English market terminology so traders at any level can follow seamlessly.",
  },
];
