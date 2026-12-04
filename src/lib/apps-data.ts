export type Platform = 'macOS' | 'Windows' | 'Linux' | 'Web';
export type AppCategory = 'Retail & POS' | 'Productivity' | 'Automation' | 'Analytics' | 'Design' | 'Developer Tools';

export interface AppFeature {
  title: string;
  description: string;
  icon: string;
}

export interface AppRelease {
  version: string;
  date: string;
  notes: string[];
  fileSizeMb: number;
}

export interface AppReview {
  id: string;
  author: string;
  role: string;
  rating: number;
  comment: string;
  date: string;
}

export interface AppFAQ {
  question: string;
  answer: string;
}

export interface CoralApp {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  category: AppCategory;
  platforms: Platform[];
  priceCents: number;
  yearlyPriceCents?: number;
  pricingModel: 'ONE_TIME' | 'SUBSCRIPTION';
  featured: boolean;
  popularityScore: number;
  rating: number;
  reviewCount: number;
  badge?: string;
  accentColor: string;
  secondaryColor: string;
  latestVersion: string;
  demoUrl: string;
  growthStage: 'Seeded' | 'Sprouting' | 'Harvested';
  features: AppFeature[];
  requirements: {
    os: string;
    memory: string;
    storage: string;
    network: string;
  };
  changelog: AppRelease[];
  reviews: AppReview[];
  faqs: AppFAQ[];
  previewMetrics: {
    label: string;
    value: string;
    trend: string;
  }[];
}

export const CORAL_APPS: CoralApp[] = [
  {
    id: 'app_seedline',
    slug: 'seedline',
    name: 'Seedline',
    tagline: 'Local-first AI research notebook that grows ideas into structured briefs.',
    description:
      'Capture scattered links, PDFs, and raw thoughts into a living knowledge reef. Runs privately on your machine with instant semantic recall.',
    longDescription:
      'Seedline was built by CoralQod for researchers, writers, and independent developers tired of cloud lock-in. Every note connects automatically with related citations, extracts structured tables, and exports clean Markdown or pitch-ready briefs in milliseconds.',
    category: 'Productivity',
    platforms: ['macOS', 'Windows', 'Linux'],
    priceCents: 2900,
    pricingModel: 'ONE_TIME',
    featured: true,
    popularityScore: 98,
    rating: 4.9,
    reviewCount: 42,
    badge: 'Flagship App',
    accentColor: '#F0674A',
    secondaryColor: '#38BDF8',
    latestVersion: '2.4.1',
    demoUrl: '/apps/seedline#interactive-preview',
    growthStage: 'Harvested',
    features: [
      {
        title: 'Zero-Latency Local Index',
        description: 'Search 100,000+ notes and PDFs under 15ms with encrypted local vectors.',
        icon: 'Zap',
      },
      {
        title: 'Organic Graph Synthesis',
        description: 'Watch concepts sprout connections automatically without manual tagging.',
        icon: 'GitBranch',
      },
      {
        title: 'One-Click Brief Export',
        description: 'Turn messy research clusters into client-ready specs and Notion/MD files.',
        icon: 'FileOutput',
      },
      {
        title: 'Own Your Vault Forever',
        description: 'Plain SQLite + Markdown files on disk. No recurring cloud tax.',
        icon: 'ShieldCheck',
      },
    ],
    requirements: {
      os: 'macOS 13+, Windows 11, or Ubuntu 22.04+',
      memory: '8 GB RAM minimum (16 GB recommended for local LLM)',
      storage: '280 MB available disk space',
      network: 'Offline-first; internet required only for license activation',
    },
    changelog: [
      {
        version: '2.4.1',
        date: '2026-11-18',
        fileSizeMb: 44.2,
        notes: [
          'Added split-pane citation highlighter for multi-PDF synthesis.',
          'Reduced idle memory footprint by 34% on Apple Silicon.',
          'Fixed keyboard shortcut collision on Linux Wayland compositors.',
        ],
      },
      {
        version: '2.4.0',
        date: '2026-10-29',
        fileSizeMb: 44.8,
        notes: [
          'Introduced Reef View: visual cluster canvas for long-form outlining.',
          'Added instant BibTeX and JSON-LD bibliography export.',
        ],
      },
    ],
    reviews: [
      {
        id: 'rev_1',
        author: 'Maya Lin',
        role: 'Staff Product Designer',
        rating: 5,
        comment:
          'Seedline replaced three subscriptions in a single afternoon. Searching five years of design research feels instant.',
        date: '2026-11-20',
      },
      {
        id: 'rev_2',
        author: 'Jonas Lindqvist',
        role: 'Indie Founder',
        rating: 5,
        comment:
          'One-time license, zero bloat, and the citation graph actually helps me finish writing instead of organizing forever.',
        date: '2026-11-08',
      },
    ],
    faqs: [
      {
        question: 'Does my Seedline license include future 2.x updates?',
        answer: 'Yes. Every one-time purchase includes all 2.x releases and lifetime offline activation.',
      },
      {
        question: 'How many devices can I activate?',
        answer: 'Each standard license covers up to 3 personal workstations across macOS, Windows, and Linux.',
      },
    ],
    previewMetrics: [
      { label: 'Indexed Nodes', value: '14,820', trend: '+12% this week' },
      { label: 'Recall Latency', value: '11 ms', trend: 'Local SQLite' },
      { label: 'Briefs Shipped', value: '38', trend: '100% private' },
    ],
  },
  {
    id: 'app_sproutflow',
    slug: 'sproutflow',
    name: 'SproutFlow',
    tagline: 'Visual webhook & automation canvas engineered for modern product teams.',
    description:
      'Wire APIs, Stripe webhooks, cron triggers, and custom TypeScript nodes in a fluid spatial workflow builder with live payload replay.',
    longDescription:
      'SproutFlow brings tactile clarity to backend glue code. Instead of burying fragile scripts across five dashboards, cultivate clean automation pipelines visually, inspect every packet in real time, and deploy reproducible bundles anywhere.',
    category: 'Automation',
    platforms: ['Web', 'macOS', 'Linux'],
    priceCents: 4900,
    yearlyPriceCents: 4900,
    pricingModel: 'SUBSCRIPTION',
    featured: true,
    popularityScore: 95,
    rating: 4.9,
    reviewCount: 98,
    badge: 'Team Favorite',
    accentColor: '#38BDF8',
    secondaryColor: '#3A3F5C',
    latestVersion: '1.9.0',
    demoUrl: '/apps/sproutflow#interactive-preview',
    growthStage: 'Harvested',
    features: [
      {
        title: 'Live Packet Time-Travel',
        description: 'Replay any failed Stripe or webhook event with one click and diff payloads.',
        icon: 'RotateCcw',
      },
      {
        title: 'TypeScript Escape Hatch',
        description: 'Drop inline typed transforms into any node when visual blocks are not enough.',
        icon: 'Code2',
      },
      {
        title: 'Zero-Downtime Branches',
        description: 'Test workflow mutations in a shadow stream before promoting to live traffic.',
        icon: 'Layers',
      },
      {
        title: 'Deterministic Retries',
        description: 'Exponential backoff, dead-letter queues, and Slack/Discord alerts out of the box.',
        icon: 'Activity',
      },
    ],
    requirements: {
      os: 'Any modern browser + optional macOS/Linux CLI runner',
      memory: '4 GB RAM for local runner',
      storage: '95 MB CLI footprint',
      network: 'HTTPS outbound for webhook endpoints',
    },
    changelog: [
      {
        version: '1.9.0',
        date: '2026-11-24',
        fileSizeMb: 31.4,
        notes: [
          'Added native Stripe v17 webhook signature verifier block.',
          'Introduced dark/light canvas mini-map with keyboard panning.',
        ],
      },
      {
        version: '1.8.4',
        date: '2026-11-02',
        fileSizeMb: 30.9,
        notes: [
          'Improved cold-start worker throughput by 2.4x.',
        ],
      },
    ],
    reviews: [
      {
        id: 'rev_3',
        author: 'Tariq Rahman',
        role: 'Engineering Lead',
        rating: 5,
        comment:
          'We moved 18 brittle Zapier zaps into SproutFlow in one weekend and cut our automation bill by 70%.',
        date: '2026-11-26',
      },
    ],
    faqs: [
      {
        question: 'Can I self-host SproutFlow workflows?',
        answer: 'Yes. Export any pipeline as a standalone Docker worker or run it via our managed edge cloud.',
      },
      {
        question: 'Is there a one-time license option?',
        answer: 'Our Indie Self-Hosted tier is available inside the Pricing page or via annual billing.',
      },
    ],
    previewMetrics: [
      { label: 'Events / Min', value: '4,280', trend: '99.98% uptime' },
      { label: 'Avg Transform', value: '8.4 ms', trend: 'Edge worker' },
      { label: 'Active Flows', value: '24', trend: '0 errors' },
    ],
  },
  {
    id: 'app_canopy',
    slug: 'canopy',
    name: 'Canopy',
    tagline: 'Privacy-first product telemetry & release pulse for apps that care about speed.',
    description:
      'Track conversion funnels, feature adoption, and Core Web Vitals without cookie banners, bloated SDKs, or creepy user profiling.',
    longDescription:
      'Canopy grows clean product intelligence from a 1.4 KB script. Watch how launches ripple through revenue, spot performance regressions right after shipping a release, and share live public metrics boards with your community.',
    category: 'Analytics',
    platforms: ['Web', 'macOS', 'Windows'],
    priceCents: 3900,
    yearlyPriceCents: 12000,
    pricingModel: 'ONE_TIME',
    featured: true,
    popularityScore: 91,
    rating: 4.8,
    reviewCount: 76,
    badge: '1.4 KB Script',
    accentColor: '#FF6B5B',
    secondaryColor: '#3A3F5C',
    latestVersion: '3.1.2',
    demoUrl: '/apps/canopy#interactive-preview',
    growthStage: 'Harvested',
    features: [
      {
        title: 'Cookieless & GDPR Ready',
        description: 'No invasive fingerprints, no consent popups killing your landing page conversion.',
        icon: 'Leaf',
      },
      {
        title: 'Revenue-Linked Funnels',
        description: 'Connect Stripe checkout events directly to acquisition channels and releases.',
        icon: 'TrendingUp',
      },
      {
        title: 'Core Web Vitals Watch',
        description: 'Automatic LCP, INP, and CLS tracking grouped by route and device class.',
        icon: 'Gauge',
      },
      {
        title: 'Release Impact Markers',
        description: 'Every git tag draws a crisp milestone line across your conversion charts.',
        icon: 'Flag',
      },
    ],
    requirements: {
      os: 'Web dashboard + macOS/Windows desktop companion',
      memory: '4 GB RAM',
      storage: '110 MB desktop app',
      network: '1.4 KB async telemetry beacon',
    },
    changelog: [
      {
        version: '3.1.2',
        date: '2026-11-19',
        fileSizeMb: 28.0,
        notes: [
          'Added automatic UTM campaign grouping and cohort retention heatmaps.',
          'Desktop companion now supports instant PNG/SVG report snapshots.',
        ],
      },
    ],
    reviews: [
      {
        id: 'rev_4',
        author: 'Elena Rostova',
        role: 'Growth Strategist',
        rating: 5,
        comment:
          'Removing heavy analytics scripts bumped our Lighthouse performance to 99 and Canopy gave us cleaner funnel answers anyway.',
        date: '2026-11-14',
      },
    ],
    faqs: [
      {
        question: 'Does Canopy slow down my website?',
        answer: 'No. The beacon weighs 1.4 KB gzipped and dispatches asynchronously via sendBeacon.',
      },
    ],
    previewMetrics: [
      { label: 'Conversion Rate', value: '4.82%', trend: '+0.9% post-v3.1' },
      { label: 'Median LCP', value: '0.84 s', trend: '99 Lighthouse' },
      { label: 'Script Weight', value: '1.4 KB', trend: 'Zero cookies' },
    ],
  },
  {
    id: 'app_kelpgrid',
    slug: 'kelpgrid',
    name: 'KelpGrid',
    tagline: 'Interactive CSS & bento token studio for design engineers.',
    description:
      'Design fluid typography scales, organic mesh gradients, and responsive bento grids visually—then export production Tailwind v3/v4 tokens.',
    longDescription:
      'KelpGrid bridges design intuition and CSS precision. Dial in clamp() fluid ramps, preview WCAG AA contrast ratios across dark and light modes in real time, and push synchronized token packages straight into GitHub.',
    category: 'Design',
    platforms: ['macOS', 'Web'],
    priceCents: 3400,
    pricingModel: 'ONE_TIME',
    featured: false,
    popularityScore: 86,
    rating: 4.8,
    reviewCount: 54,
    badge: 'New Release',
    accentColor: '#F0674A',
    secondaryColor: '#FF6B5B',
    latestVersion: '1.3.0',
    demoUrl: '/apps/kelpgrid#interactive-preview',
    growthStage: 'Sprouting',
    features: [
      {
        title: 'Live Clamp() Curve Editor',
        description: 'Tweak viewport breakpoints visually and copy exact CSS custom properties.',
        icon: 'Sliders',
      },
      {
        title: 'WCAG AA/AAA Guardrails',
        description: 'Instant contrast verification across every surface and interactive token.',
        icon: 'Eye',
      },
    ],
    requirements: {
      os: 'macOS 13+ or Chromium/Firefox/Safari',
      memory: '4 GB RAM',
      storage: '75 MB',
      network: 'Optional GitHub sync',
    },
    changelog: [
      {
        version: '1.3.0',
        date: '2026-11-10',
        fileSizeMb: 24.5,
        notes: ['Added multi-stop radial gradient mesh generator with CSS export.'],
      },
    ],
    reviews: [],
    faqs: [
      {
        question: 'Does it export Tailwind CSS configs?',
        answer: 'Yes—both CSS variables and tailwind.config.ts theme mappings are generated in one click.',
      },
    ],
    previewMetrics: [
      { label: 'Token Contrast', value: '11.4:1', trend: 'WCAG AAA' },
      { label: 'Fluid Steps', value: '8', trend: '8px baseline' },
      { label: 'Export Targets', value: 'CSS / TW', trend: 'Instant copy' },
    ],
  },
  {
    id: 'app_reefpulse',
    slug: 'reefpulse',
    name: 'ReefPulse',
    tagline: 'Menu-bar release monitor & customer license console for solo makers.',
    description:
      'Watch Stripe checkouts, GitHub releases, error budgets, and license activations from a quiet desktop HUD built for indie software studios.',
    longDescription:
      'ReefPulse gives software creators a calm mission control right in the menu bar. Celebrate each sale with a gentle chime, inspect download health, and generate complimentary VIP keys without opening ten browser tabs.',
    category: 'Developer Tools',
    platforms: ['macOS', 'Windows', 'Linux'],
    priceCents: 2400,
    pricingModel: 'ONE_TIME',
    featured: false,
    popularityScore: 84,
    rating: 4.9,
    reviewCount: 41,
    accentColor: '#38BDF8',
    secondaryColor: '#FF6B5B',
    latestVersion: '1.5.2',
    demoUrl: '/apps/reefpulse#interactive-preview',
    growthStage: 'Harvested',
    features: [
      {
        title: 'Stripe & Webhook Stream',
        description: 'Real-time revenue ticker with instant refund and license lookup.',
        icon: 'CreditCard',
      },
      {
        title: 'Release Checksum Guard',
        description: 'Verify signed DMG/EXE artifacts before customers hit download.',
        icon: 'Lock',
      },
    ],
    requirements: {
      os: 'macOS 13+, Windows 11, Linux',
      memory: '2 GB RAM',
      storage: '48 MB',
      network: 'Requires Stripe / GitHub API token',
    },
    changelog: [
      {
        version: '1.5.2',
        date: '2026-11-01',
        fileSizeMb: 19.2,
        notes: ['Added keyboard-driven license revocation and CSV ledger export.'],
      },
    ],
    reviews: [],
    faqs: [
      {
        question: 'Are API keys stored securely?',
        answer: 'All credentials stay encrypted in your OS Keychain / Credential Manager.',
      },
    ],
    previewMetrics: [
      { label: 'MRR Pulse', value: '$12.4k', trend: '+18% MoM' },
      { label: 'Signed Builds', value: '100%', trend: 'SHA-256 ok' },
      { label: 'CPU Footprint', value: '0.2%', trend: 'Native Rust' },
    ],
  },
  {
    id: 'app_labherkhata',
    slug: 'labherkhata',
    name: 'LabherKhata',
    tagline: 'Offline-first desktop POS, inventory, Baki credit ledger, and CRM built for retail shops.',
    description:
      'Process rapid barcode checkouts, manage batch-tracked stock & size/color variants, print thermal & A4 invoices in Bangla/English, track Baki dues, and sync over local Wi-Fi.',
    longDescription:
      'LabherKhata is a complete offline-first retail operating system powered by local SQLite WAL storage and AES-256 encrypted automatic backups. Engineered for fast retail counters, it combines instant barcode and variant matrix scanning, promo coupon campaigns, Bronze-to-Platinum loyalty tiers, FEFO/FIFO expiry batch control, supplier purchase ledgers, P&L reporting, and a local port-8550 LAN sync server for mobile devices.',
    category: 'Retail & POS',
    platforms: ['macOS', 'Windows'],
    priceCents: 3900,
    pricingModel: 'ONE_TIME',
    featured: true,
    popularityScore: 97,
    rating: 4.9,
    reviewCount: 64,
    badge: 'Offline POS',
    accentColor: '#358280',
    secondaryColor: '#F0674A',
    latestVersion: '2.5.0',
    demoUrl: '/apps/labherkhata#interactive-preview',
    growthStage: 'Harvested',
    features: [
      {
        title: 'High-Speed POS & Thermal Printing',
        description:
          'Code-128 barcode & variant scanning, held carts, split payments, USB/LAN ESC/POS receipts, and bilingual Bangla/English A4 PDF invoices.',
        icon: 'Zap',
      },
      {
        title: 'Variants, Wholesale Tiers & Batch Control',
        description:
          'Size × Color matrix inventory, multi-unit wholesale pricing, production/expiry tracking, and automatic FEFO/FIFO stock deduction.',
        icon: 'Layers',
      },
      {
        title: 'Customer CRM, Baki Ledger & Loyalty',
        description:
          'Full customer due & credit limit tracking, installment repayments, promo coupon campaigns, and Bronze-to-Platinum loyalty point multipliers.',
        icon: 'CreditCard',
      },
      {
        title: 'LAN Multi-Device Sync & AES-256 Backups',
        description:
          'Local port-8550 Wi-Fi server with QR pairing for mobile monitors, Admin/Staff RBAC, audit logs, P&L reports, and encrypted backups.',
        icon: 'ShieldCheck',
      },
    ],
    requirements: {
      os: 'macOS 13+ (Apple Silicon / Intel) or Windows 10/11',
      memory: '4 GB RAM minimum (8 GB recommended)',
      storage: '180 MB application bundle + local SQLite WAL database',
      network: '100% offline-first; optional local Wi-Fi (port 8550) for LAN device sync',
    },
    changelog: [
      {
        version: '2.5.0',
        date: '2026-11-29',
        fileSizeMb: 146.0,
        notes: [
          'Added Promo Codes & Coupon Campaigns with percentage/fixed caps, expiry dates, and usage limits.',
          'Added full Customer CRM Profiles, Bronze-to-Platinum Loyalty Tiers, and POS point redemptions.',
          'Added Size/Color Product Variants matrix generator, per-variant SKU/barcode lookup, and stock sync.',
          'Switched UI read paths to lock-free SQLite read sessions and pre-extracted Flutter client for instant macOS launch.',
        ],
      },
      {
        version: '2.4.0',
        date: '2026-11-12',
        fileSizeMb: 142.5,
        notes: [
          'Added FEFO/FIFO batch expiry enforcement, supplier credit returns, and bilingual 58mm/80mm PDF receipts.',
          'Hardened AES-256 automated backups and QR-paired port-8550 LAN mobile companion sync.',
        ],
      },
    ],
    reviews: [
      {
        id: 'rev_lk_1',
        author: 'Tariqul Islam',
        role: 'Retail Store Owner, Dhaka',
        rating: 5,
        comment:
          'LabherKhata runs smoothly even when internet drops completely. Our cashiers handle barcode billing, Baki dues, and Bangla thermal receipts in seconds.',
        date: '2026-11-28',
      },
      {
        id: 'rev_lk_2',
        author: 'Nusrat Jahan',
        role: 'Operations Manager, CraftBazar',
        rating: 5,
        comment:
          'Size/color variant stock, supplier ledgers, and AES-256 backups on exit saved us hours every single week.',
        date: '2026-11-22',
      },
    ],
    faqs: [
      {
        question: 'Does LabherKhata work without an internet connection?',
        answer:
          'Yes. LabherKhata is 100% offline-first using a local SQLite database and offline Ed25519 license verification. Optional local Wi-Fi on port 8550 connects mobile devices without cloud dependency.',
      },
      {
        question: 'Does it support thermal printers, barcodes, and Bangla receipts?',
        answer:
          'Yes. It prints Code-128 barcode labels (thermal roll & A4 sheets) and supports USB/LAN ESC/POS thermal receipts plus bilingual Bangla/English PDF invoices.',
      },
      {
        question: 'How is store data backed up?',
        answer:
          'LabherKhata creates automated AES-256 encrypted backups on exit with one-click verified restore into an isolated recovery copy.',
      },
    ],
    previewMetrics: [
      { label: 'Catalog Speed', value: '< 50 ms', trend: 'SQLite WAL reads' },
      { label: 'Retail Modules', value: '22+', trend: 'POS · CRM · P&L' },
      { label: 'Offline Sync', value: 'Port 8550', trend: 'AES-256 backups' },
    ],
  },
];

export const FARM_STAGES = [
  {
    step: '01',
    phase: 'Scope',
    subtitle: 'Focused Problem Discovery',
    description:
      'Every CoralQod application begins with one real workflow bottleneck—scoped tightly and stripped of enterprise bloat.',
    metric: '48-hour interactive prototype',
    color: '#F0674A',
  },
  {
    step: '02',
    phase: 'Build',
    subtitle: 'Local-First Engineering',
    description:
      'We build native-speed desktop and web tools with responsive 60fps interfaces, keyboard shortcuts, and offline storage.',
    metric: '100% WCAG AA & sub-50ms interactions',
    color: '#38BDF8',
  },
  {
    step: '03',
    phase: 'Verify',
    subtitle: 'Signed & Benchmarked Releases',
    description:
      'Before any release ships, it passes strict memory budgets, cryptographic artifact signing, and offline license verification.',
    metric: 'Signed builds + instant checksums',
    color: '#FF6B5B',
  },
  {
    step: '04',
    phase: 'Ship',
    subtitle: 'Direct Checkout, Instant Keys, Forever Yours',
    description:
      'Buy directly on coralqod.com. Your license key, invoice, and verified download link unlock immediately after checkout.',
    metric: 'Instant license fulfillment',
    color: '#F0674A',
  },
];

export const FARM_STATS = [
  { label: 'Focused Desktop & Web Apps', value: 6, suffix: '' },
  { label: 'Local Index Search Latency', value: 15, suffix: ' ms' },
  { label: 'Analytics Beacon Weight', value: 1.4, suffix: ' KB' },
  { label: 'Money-Back Guarantee', value: 14, suffix: ' Days' },
];

export const TESTIMONIALS = [
  {
    quote:
      'CoralQod feels like the antithesis of bloated SaaS. Seedline loads instantly, keeps everything on my SSD, and searches years of notes in milliseconds.',
    author: 'Devon Mercer',
    role: 'Principal Engineer, Northstar Labs',
    company: 'Northstar Labs',
    appUsed: 'Seedline',
    initials: 'DM',
  },
  {
    quote:
      'Buying Seedline and Canopy directly took twenty seconds—license key in my inbox, verified installer downloaded, zero friction.',
    author: 'Sadia Chowdhury',
    role: 'Founder, Studio Kin',
    company: 'Studio Kin',
    appUsed: 'Seedline & Canopy',
    initials: 'SC',
  },
  {
    quote:
      'SproutFlow replaced three fragile automation tools for our release pipeline. Being able to inspect and replay webhook payloads saves hours.',
    author: 'Marcus Vance',
    role: 'CTO, Waveform Studio',
    company: 'Waveform Studio',
    appUsed: 'SproutFlow',
    initials: 'MV',
  },
];

export const PRICING_TIERS = [
  {
    id: 'seedling',
    name: 'Single App License',
    description:
      'Buy any individual desktop app outright ($24–$39 one-time), or SproutFlow Cloud Runner at $49/year.',
    monthlyPrice: 24,
    yearlyPrice: 24,
    pricePrefix: 'From ',
    billingLabel: 'one-time ($24–$39) · SproutFlow $49/yr',
    highlighted: false,
    cta: 'Browse Apps',
    href: '/apps',
    features: [
      'ReefPulse $24 · Seedline $29 · KelpGrid $34 · Canopy & LabherKhata $39',
      'SproutFlow Cloud Runner $49/year (billed annually)',
      'Up to 3 personal workstations per license',
      'Signed macOS, Windows & Linux downloads',
      'Instant license key & PDF invoice',
    ],
  },
  {
    id: 'greenhouse',
    name: 'All-Apps Pass',
    description: 'Unlock all 6 current and upcoming CoralQod applications under one subscription.',
    monthlyPrice: 19,
    yearlyPrice: 15,
    pricePrefix: '',
    billingLabel: 'per month · billed annually ($180/yr)',
    highlighted: true,
    badge: 'Best Value',
    cta: 'Buy All-Apps Pass',
    href: '/checkout?bundle=greenhouse',
    features: [
      'All 6 CoralQod applications included',
      'SproutFlow managed worker quota',
      'Canopy 500k monthly events included',
      'Early access to upcoming releases',
      '5 workstation seats + sync vault',
    ],
  },
  {
    id: 'ecosystem',
    name: 'Team & Enterprise',
    description: 'Volume licensing, SSO/SAML, custom SLAs, and dedicated release channels.',
    monthlyPrice: 79,
    yearlyPrice: 64,
    pricePrefix: '',
    billingLabel: 'per month · billed annually (up to 15 seats)',
    highlighted: false,
    cta: 'Contact Sales',
    href: '/contact?topic=enterprise',
    features: [
      '15+ transferable team seats',
      'Centralized team license management',
      'Custom invoicing & PO billing',
      'Dedicated Slack channel & SLA',
      'Self-hosted Docker & offline bundles',
    ],
  },
];

export const BLOG_POSTS = [
  {
    slug: 'why-we-built-an-application-farm',
    title: 'Why We Built a Direct Software Studio Instead of Another SaaS Suite',
    date: '2026-11-21',
    readTime: '5 min read',
    tag: 'Philosophy',
    excerpt:
      'Software thrives when each tool has sharp boundaries, honest pricing, and room to breathe. Inside the CoralQod engineering model.',
    content: [
      'Modern software often feels like an overgrown warehouse—dozens of features bolted onto a single login wall, charged monthly whether you open them or not.',
      'At CoralQod, we build focused tools with tight boundaries. Each app starts with a single question: can we solve one problem in under 50MB and under 16ms per frame?',
      'When you buy through the CoralQod website, you purchase directly from the builders who wrote every shader, database migration, and keyboard shortcut—complete with verifiable checksums and instant license keys.',
    ],
  },
  {
    slug: 'designing-60fps-webgl-without-draining-batteries',
    title: 'Designing 60fps WebGL & GSAP Storytelling That Respects Battery Life',
    date: '2026-11-12',
    readTime: '6 min read',
    tag: 'Engineering',
    excerpt:
      'How our storefront renders interactive Three.js particle fields while keeping Lighthouse above 95 and respecting prefers-reduced-motion.',
    content: [
      'Visual richness should never tax the visitor with fan noise or janky scrolling. On coralqod.com, our hero Three.js scene caps pixel ratios, pauses automatically when scrolled out of view, and swaps to a serene CSS gradient-mesh when reduced motion is enabled.',
      'By pairing Lenis smooth scrolling with GPU-composited transform/opacity animations in GSAP ScrollTrigger, every section transitions effortlessly at 60fps across laptops and mobile devices.',
    ],
  },
  {
    slug: 'seedline-2-4-local-vector-synthesis',
    title: 'Seedline 2.4: Sub-15ms Local Vector Search Across 100k Notes',
    date: '2026-10-29',
    readTime: '4 min read',
    tag: 'Release',
    excerpt:
      'A closer look at how Seedline indexes research archives directly on your SSD with zero cloud round-trips.',
    content: [
      'Seedline 2.4 introduces quantized HNSW indexes embedded inside SQLite, slashing cold-start memory usage while keeping semantic search blazingly fast.',
      'Existing Seedline license holders can download v2.4.1 immediately from their Customer Dashboard.',
    ],
  },
];

export const GREENHOUSE_PASS_PLANS = {
  'greenhouse-monthly': {
    slug: 'greenhouse-monthly',
    name: 'CoralQod All-Apps Pass (Monthly)',
    tagline: 'Complete CoralQod software suite · billed monthly',
    priceCents: (PRICING_TIERS.find((t) => t.id === 'greenhouse')?.monthlyPrice ?? 19) * 100,
  },
  'greenhouse-yearly': {
    slug: 'greenhouse-yearly',
    name: 'CoralQod All-Apps Pass (Annual)',
    tagline: 'Complete CoralQod software suite · billed annually',
    priceCents: (PRICING_TIERS.find((t) => t.id === 'greenhouse')?.yearlyPrice ?? 15) * 12 * 100,
  },
} as const;

export function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(cents % 100 === 0 ? 0 : 2)}`;
}

export function getAppBySlug(slug: string): CoralApp | undefined {
  return CORAL_APPS.find((app) => app.slug === slug);
}
