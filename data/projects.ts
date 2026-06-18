export type CaseSection = { heading: string; body: string };

export type Project = {
  slug: string;
  title: string;
  /** short descriptor shown on the tile, e.g. "Fintech · Mobile app" */
  subtitle: string;
  category: string;
  year: string;
  role: string;
  timeline: string;
  tools: string[];
  /** two-stop gradient used for the tile + case-study hero */
  gradient: [string, string];
  /** problem → outcome teaser */
  summary: string;
  /** the context / problem */
  overview: string;
  process: CaseSection[];
  solution: string;
  impact: { label: string; value: string }[];
};

export const projects: Project[] = [
  {
    slug: "aurora-finance",
    title: "Aurora Finance",
    subtitle: "Fintech · Mobile app",
    category: "Product UX",
    year: "2025",
    role: "Lead Product Designer",
    timeline: "4 months",
    tools: ["Figma", "Framer", "Maze"],
    gradient: ["#1d9e9e", "#185fa5"],
    summary:
      "Reimagined a cluttered banking app into a calm, glanceable money companion — lifting task completion by 34%.",
    overview:
      "Aurora's existing app buried everyday actions under dense menus. New users dropped off before their first transfer, and support tickets were dominated by 'where do I find…' questions. The goal: make the 5 most common tasks reachable in a single thumb-friendly view.",
    process: [
      {
        heading: "Research",
        body: "Ran 12 moderated sessions and mined 6 months of support logs to map where intent and interface diverged. A jobs-to-be-done framing surfaced five recurring 'money moments'.",
      },
      {
        heading: "Architecture",
        body: "Collapsed a four-level menu into a single adaptive home that reorders itself around recent behaviour, with a persistent quick-action bar.",
      },
      {
        heading: "Prototype & test",
        body: "Built a motion-rich Framer prototype and tested two navigation models with 40 users; the adaptive home won on both speed and confidence.",
      },
    ],
    solution:
      "A single-screen home that surfaces the right action at the right moment, with soft motion that makes balances and transfers feel tangible rather than transactional.",
    impact: [
      { label: "Task completion", value: "+34%" },
      { label: "Time to transfer", value: "−41%" },
      { label: "App store rating", value: "4.7★" },
    ],
  },
  {
    slug: "lumen-design-system",
    title: "Lumen Design System",
    subtitle: "Design system · Web",
    category: "Design Systems",
    year: "2024",
    role: "Design Systems Lead",
    timeline: "6 months",
    tools: ["Figma", "Tokens Studio", "Storybook"],
    gradient: ["#e87a3a", "#d4537e"],
    summary:
      "Unified five fragmented product teams under one token-driven system, cutting design-to-dev handoff time in half.",
    overview:
      "Five squads were shipping five subtly different button styles. Inconsistency slowed delivery and eroded trust. Lumen set out to be a single, themeable source of truth that engineers actually wanted to use.",
    process: [
      {
        heading: "Audit",
        body: "Catalogued 340 components across products and found 11 'blue' values alone. The audit became the business case for consolidation.",
      },
      {
        heading: "Tokens",
        body: "Designed a three-tier token architecture (primitive → semantic → component) so light, dark and brand themes derive from one set of decisions.",
      },
      {
        heading: "Adoption",
        body: "Paired the Figma library with a live Storybook and ran weekly office hours to migrate teams without freezing their roadmaps.",
      },
    ],
    solution:
      "A themeable system where one token change ripples safely across every product, with documentation that pairs design intent with copy-pasteable code.",
    impact: [
      { label: "Handoff time", value: "−50%" },
      { label: "Components reused", value: "92%" },
      { label: "Teams onboarded", value: "5 / 5" },
    ],
  },
  {
    slug: "calmly-wellness",
    title: "Calmly",
    subtitle: "Wellness · Cross-platform",
    category: "End-to-end UX",
    year: "2025",
    role: "Product Designer",
    timeline: "5 months",
    tools: ["Figma", "Spline", "After Effects"],
    gradient: ["#6b5cff", "#b96cff"],
    summary:
      "Designed a daily mindfulness ritual that people keep — 3× higher 30-day retention than the category benchmark.",
    overview:
      "Most wellness apps win the install and lose the habit. Calmly needed an onboarding and daily loop that felt personal and unintimidating, turning a one-time download into a returning ritual.",
    process: [
      {
        heading: "Discovery",
        body: "Diary studies revealed that guilt — not lack of time — drove churn. The design had to remove pressure, not add streak anxiety.",
      },
      {
        heading: "Concept",
        body: "Replaced rigid streaks with a gentle, living 'breathing' visual that reflects consistency without punishing gaps.",
      },
      {
        heading: "Motion",
        body: "Crafted ambient 3D and micro-animations so the first session feels calming within seconds, setting the emotional tone.",
      },
    ],
    solution:
      "A forgiving daily loop anchored by an ambient, motion-led home that rewards returning rather than shaming absence.",
    impact: [
      { label: "30-day retention", value: "3×" },
      { label: "Daily sessions", value: "+58%" },
      { label: "Onboarding done", value: "81%" },
    ],
  },
  {
    slug: "kontext-commerce",
    title: "Kontext",
    subtitle: "Commerce · Web platform",
    category: "Product UX",
    year: "2024",
    role: "Senior Product Designer",
    timeline: "3 months",
    tools: ["Figma", "Webflow", "Hotjar"],
    gradient: ["#f0b429", "#d4537e"],
    summary:
      "Rebuilt a high-traffic checkout into a guided, single-flow experience — recovering 22% of abandoned carts.",
    overview:
      "Kontext's checkout leaked revenue at every step: too many fields, unclear costs, and surprise shipping. The brief was to rebuild trust and momentum without changing the underlying platform.",
    process: [
      {
        heading: "Funnel analysis",
        body: "Session replays and funnel data pinpointed the exact field where users hesitated and the moment shipping cost killed intent.",
      },
      {
        heading: "Redesign",
        body: "Collapsed checkout into a single progressive flow with costs shown upfront and inline validation that never blocks forward motion.",
      },
      {
        heading: "Validate",
        body: "A/B tested the new flow against the legacy one across 20k sessions to confirm the lift before full rollout.",
      },
    ],
    solution:
      "A single-page, momentum-preserving checkout with transparent pricing and reassurance exactly where doubt used to creep in.",
    impact: [
      { label: "Cart recovery", value: "+22%" },
      { label: "Checkout time", value: "−37%" },
      { label: "Support tickets", value: "−29%" },
    ],
  },
];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);

export const projectSlugs = projects.map((p) => p.slug);
