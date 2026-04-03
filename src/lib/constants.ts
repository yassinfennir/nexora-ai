/* ═══════════════════════════════════════════════════════════════════
   NEXORA AI — Application Constants
   Central source of truth for plans, features, navigation, and content.
   ═══════════════════════════════════════════════════════════════════ */

/* ── Plan Types ─────────────────────────────────────────────────── */

export interface PlanFeature {
  text: string;
  included: boolean;
}

export interface Plan {
  id: string;
  name: string;
  description: string;
  priceMonthly: number;
  priceYearly: number;
  currency: string;
  badge?: string;
  highlighted: boolean;
  features: PlanFeature[];
  ctaText: string;
  stripePriceIdMonthly: string;
  stripePriceIdYearly: string;
}

export const PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    description: "Perfect for individuals and small projects getting started with AI.",
    priceMonthly: 49,
    priceYearly: 470,
    currency: "EUR",
    highlighted: false,
    features: [
      { text: "5,000 AI generations per month", included: true },
      { text: "3 AI tools included", included: true },
      { text: "Basic analytics dashboard", included: true },
      { text: "Email support (48h response)", included: true },
      { text: "1 team member", included: true },
      { text: "API access (100 req/min)", included: true },
      { text: "Custom model fine-tuning", included: false },
      { text: "Priority support", included: false },
      { text: "White-label solutions", included: false },
      { text: "Dedicated account manager", included: false },
    ],
    ctaText: "Start Free Trial",
    stripePriceIdMonthly: "price_starter_monthly",
    stripePriceIdYearly: "price_starter_yearly",
  },
  {
    id: "pro",
    name: "Pro",
    description: "For growing teams that need more power and advanced AI capabilities.",
    priceMonthly: 99,
    priceYearly: 950,
    currency: "EUR",
    badge: "Most Popular",
    highlighted: true,
    features: [
      { text: "50,000 AI generations per month", included: true },
      { text: "All 12 AI tools included", included: true },
      { text: "Advanced analytics & insights", included: true },
      { text: "Priority email support (12h)", included: true },
      { text: "Up to 10 team members", included: true },
      { text: "API access (1,000 req/min)", included: true },
      { text: "Custom model fine-tuning", included: true },
      { text: "Priority support", included: true },
      { text: "White-label solutions", included: false },
      { text: "Dedicated account manager", included: false },
    ],
    ctaText: "Start Free Trial",
    stripePriceIdMonthly: "price_pro_monthly",
    stripePriceIdYearly: "price_pro_yearly",
  },
  {
    id: "business",
    name: "Business",
    description: "Enterprise-grade AI platform with unlimited power and dedicated support.",
    priceMonthly: 199,
    priceYearly: 1910,
    currency: "EUR",
    highlighted: false,
    features: [
      { text: "Unlimited AI generations", included: true },
      { text: "All 12 AI tools + early access", included: true },
      { text: "Real-time analytics & reporting", included: true },
      { text: "24/7 priority support + Slack", included: true },
      { text: "Unlimited team members", included: true },
      { text: "API access (unlimited)", included: true },
      { text: "Custom model fine-tuning", included: true },
      { text: "Priority support", included: true },
      { text: "White-label solutions", included: true },
      { text: "Dedicated account manager", included: true },
    ],
    ctaText: "Contact Sales",
    stripePriceIdMonthly: "price_business_monthly",
    stripePriceIdYearly: "price_business_yearly",
  },
];

/* ── AI Tools ───────────────────────────────────────────────────── */

export interface AiTool {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
  availableIn: string[];
}

export const AI_TOOLS: AiTool[] = [
  {
    id: "content-writer",
    name: "Content Writer",
    description: "Generate blog posts, marketing copy, and social media content in seconds.",
    icon: "PenLine",
    category: "Content",
    availableIn: ["starter", "pro", "business"],
  },
  {
    id: "code-assistant",
    name: "Code Assistant",
    description: "Write, debug, and optimize code across 50+ programming languages.",
    icon: "Code",
    category: "Development",
    availableIn: ["starter", "pro", "business"],
  },
  {
    id: "image-generator",
    name: "Image Generator",
    description: "Create stunning visuals, illustrations, and product mockups with AI.",
    icon: "Image",
    category: "Creative",
    availableIn: ["starter", "pro", "business"],
  },
  {
    id: "data-analyst",
    name: "Data Analyst",
    description: "Transform raw data into actionable insights with automated analysis.",
    icon: "BarChart3",
    category: "Analytics",
    availableIn: ["pro", "business"],
  },
  {
    id: "email-composer",
    name: "Email Composer",
    description: "Craft professional emails, sequences, and newsletters that convert.",
    icon: "Mail",
    category: "Content",
    availableIn: ["pro", "business"],
  },
  {
    id: "seo-optimizer",
    name: "SEO Optimizer",
    description: "Analyze and optimize content for search engines with keyword intelligence.",
    icon: "Search",
    category: "Marketing",
    availableIn: ["pro", "business"],
  },
  {
    id: "chat-builder",
    name: "Chatbot Builder",
    description: "Build intelligent conversational AI chatbots without writing code.",
    icon: "MessageSquare",
    category: "Automation",
    availableIn: ["pro", "business"],
  },
  {
    id: "document-parser",
    name: "Document Parser",
    description: "Extract structured data from PDFs, invoices, and contracts instantly.",
    icon: "FileText",
    category: "Automation",
    availableIn: ["pro", "business"],
  },
  {
    id: "translation-engine",
    name: "Translation Engine",
    description: "Translate content across 100+ languages with context-aware accuracy.",
    icon: "Globe",
    category: "Content",
    availableIn: ["pro", "business"],
  },
  {
    id: "voice-synth",
    name: "Voice Synthesizer",
    description: "Convert text to natural-sounding speech in multiple voices and languages.",
    icon: "Mic",
    category: "Creative",
    availableIn: ["business"],
  },
  {
    id: "workflow-automator",
    name: "Workflow Automator",
    description: "Connect apps and automate complex business processes with AI logic.",
    icon: "Workflow",
    category: "Automation",
    availableIn: ["business"],
  },
  {
    id: "model-trainer",
    name: "Model Trainer",
    description: "Fine-tune AI models on your own data for domain-specific accuracy.",
    icon: "Brain",
    category: "Advanced",
    availableIn: ["business"],
  },
];

/* ── Navigation ─────────────────────────────────────────────────── */

export interface NavItem {
  label: string;
  href: string;
  icon: string;
  badge?: string;
}

export const SIDEBAR_NAV: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: "LayoutDashboard" },
  { label: "AI Tools", href: "/dashboard/tools", icon: "Sparkles" },
  { label: "Projects", href: "/dashboard/projects", icon: "FolderKanban" },
  { label: "Analytics", href: "/dashboard/analytics", icon: "BarChart3" },
  { label: "Team", href: "/dashboard/team", icon: "Users" },
  { label: "API Keys", href: "/dashboard/api-keys", icon: "Key" },
  { label: "Billing", href: "/dashboard/billing", icon: "CreditCard" },
  { label: "Settings", href: "/dashboard/settings", icon: "Settings" },
];

export const MARKETING_NAV: NavItem[] = [
  { label: "Features", href: "#features", icon: "Sparkles" },
  { label: "Pricing", href: "#pricing", icon: "CreditCard" },
  { label: "Testimonials", href: "#testimonials", icon: "Quote" },
  { label: "FAQ", href: "#faq", icon: "HelpCircle" },
];

/* ── Testimonials ───────────────────────────────────────────────── */

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Sarah Chen",
    role: "Head of Marketing",
    company: "Luminary Digital",
    avatar: "SC",
    content:
      "Nexora AI cut our content production time by 70%. What used to take our team a full day now takes under two hours. The quality of the AI-generated copy is remarkably close to our brand voice.",
    rating: 5,
  },
  {
    id: "t2",
    name: "Marcus Andersson",
    role: "CTO",
    company: "Nordic SaaS Co",
    avatar: "MA",
    content:
      "We integrated the Nexora API into our product pipeline in under a week. The Code Assistant alone saved our engineering team 15+ hours per sprint. The documentation is excellent.",
    rating: 5,
  },
  {
    id: "t3",
    name: "Elena Petrova",
    role: "Founder & CEO",
    company: "DataFlow Analytics",
    avatar: "EP",
    content:
      "The Data Analyst tool transformed how we deliver insights to clients. We went from manual Excel reports to automated AI-powered dashboards. Our clients are blown away.",
    rating: 5,
  },
  {
    id: "t4",
    name: "James Okafor",
    role: "Operations Manager",
    company: "SwiftLogistics",
    avatar: "JO",
    content:
      "The Workflow Automator replaced three separate tools we were paying for. Setup was straightforward, and the AI handles edge cases we never thought to account for. Incredible ROI.",
    rating: 4,
  },
  {
    id: "t5",
    name: "Lisa Nakamura",
    role: "Creative Director",
    company: "PixelForge Studio",
    avatar: "LN",
    content:
      "As a design agency, we were skeptical about AI-generated images. Nexora changed our minds completely. The Image Generator produces concepts that actually inspire our final designs.",
    rating: 5,
  },
  {
    id: "t6",
    name: "David Morales",
    role: "VP of Sales",
    company: "CloserHQ",
    avatar: "DM",
    content:
      "Our sales team uses the Email Composer daily. Response rates on our outbound sequences jumped 40% after switching to AI-crafted messaging. The ROI paid for the annual plan in the first month.",
    rating: 5,
  },
];

/* ── FAQ ─────────────────────────────────────────────────────────── */

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    question: "What is Nexora AI and how does it work?",
    answer:
      "Nexora AI is a comprehensive AI platform that provides 12 specialized tools for content creation, code generation, data analysis, and workflow automation. Our platform uses state-of-the-art language models fine-tuned for business use cases, accessible through a web dashboard or REST API.",
  },
  {
    id: "faq-2",
    question: "Is there a free trial available?",
    answer:
      "Yes, every plan includes a 14-day free trial with full access to all features in that tier. No credit card is required to start. You can upgrade, downgrade, or cancel anytime during the trial.",
  },
  {
    id: "faq-3",
    question: "How does billing work?",
    answer:
      "We offer monthly and yearly billing cycles. Yearly plans save you approximately 20% compared to monthly billing. All payments are processed securely through Stripe. You can switch between plans at any time, and we prorate the difference.",
  },
  {
    id: "faq-4",
    question: "Can I integrate Nexora AI into my existing tools?",
    answer:
      "Absolutely. All plans include API access with comprehensive documentation. We provide SDKs for JavaScript, Python, and Go. The Workflow Automator tool also supports direct integrations with popular platforms like Slack, Notion, and Google Workspace.",
  },
  {
    id: "faq-5",
    question: "Is my data secure?",
    answer:
      "Security is our top priority. All data is encrypted at rest (AES-256) and in transit (TLS 1.3). We are SOC 2 Type II compliant and GDPR compliant. Your data is never used to train our models, and you can request full data deletion at any time.",
  },
  {
    id: "faq-6",
    question: "What happens if I exceed my monthly generation limit?",
    answer:
      "You will receive an email notification at 80% and 100% usage. Once you hit the limit, you can either upgrade your plan instantly or purchase additional generation packs. Service is never interrupted without warning.",
  },
  {
    id: "faq-7",
    question: "Can I use Nexora AI for commercial projects?",
    answer:
      "Yes, all content generated through Nexora AI is fully licensed for commercial use. You own 100% of the output. There are no restrictions on using generated content in client projects, products, or published materials.",
  },
  {
    id: "faq-8",
    question: "How do I get support if something goes wrong?",
    answer:
      "Starter plans include email support with 48-hour response times. Pro plans get priority email support with 12-hour response. Business plans receive 24/7 support via email, chat, and a dedicated Slack channel with a named account manager.",
  },
];

/* ── Stats ───────────────────────────────────────────────────────── */

export interface Stat {
  label: string;
  value: string;
  suffix?: string;
  description: string;
}

export const STATS: Stat[] = [
  {
    label: "Active Users",
    value: "12,000",
    suffix: "+",
    description: "Teams and individuals using Nexora AI daily",
  },
  {
    label: "AI Generations",
    value: "50M",
    suffix: "+",
    description: "Content pieces generated since launch",
  },
  {
    label: "Time Saved",
    value: "2.4M",
    suffix: " hrs",
    description: "Hours of work saved for our customers",
  },
  {
    label: "Uptime",
    value: "99.99",
    suffix: "%",
    description: "Platform reliability over the last 12 months",
  },
];

/* ── App Metadata ───────────────────────────────────────────────── */

export const APP_NAME = "Nexora AI" as const;
export const APP_DESCRIPTION =
  "The AI-powered platform that supercharges your workflow with 12 specialized tools for content, code, data, and automation." as const;
export const APP_URL = "https://nexora.ai" as const;
export const SUPPORT_EMAIL = "support@nexora.ai" as const;

export const SOCIAL_LINKS = {
  twitter: "https://x.com/nexora_ai",
  github: "https://github.com/nexora-ai",
  linkedin: "https://linkedin.com/company/nexora-ai",
  discord: "https://discord.gg/nexora-ai",
} as const;
