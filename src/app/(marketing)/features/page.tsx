import type { Metadata } from "next";
import Link from "next/link";
import {
  MessageSquareMore,
  Reply,
  UserCheck,
  Send,
  CalendarCheck,
  BarChart3,
  ArrowRight,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Features | Nexora AI - Powerful AI Tools for Every Business",
  description:
    "Discover Nexora AI's suite of intelligent tools: AI Chatbot, Smart Reply Generator, Lead Capture, Automated Follow-ups, Booking Assistant, and Business Analytics. Automate your business today.",
  openGraph: {
    title: "Features | Nexora AI",
    description:
      "Powerful AI tools that automate conversations, capture leads, and grow your business 24/7.",
  },
};

const FEATURES = [
  {
    icon: MessageSquareMore,
    title: "AI Chatbot",
    subtitle: "Your 24/7 customer support agent",
    description:
      "Deploy an intelligent chatbot that understands your business inside and out. Trained on your products, services, and FAQs, it handles customer inquiries instantly -- day or night. From answering pricing questions to guiding users through your offerings, the AI Chatbot reduces response times from hours to seconds while maintaining a natural, human-like conversation flow.",
    highlights: [
      "Trained on your specific business data and knowledge base",
      "Handles multiple conversations simultaneously without fatigue",
      "Seamlessly escalates complex issues to your human team",
      "Supports multiple languages for global customer reach",
    ],
    gradient: "from-indigo-500 via-purple-500 to-pink-500",
  },
  {
    icon: Reply,
    title: "Smart Reply Generator",
    subtitle: "Professional responses in one click",
    description:
      "Never stare at a blank screen trying to craft the perfect response again. The Smart Reply Generator analyzes incoming messages and generates contextually appropriate, on-brand replies in seconds. Whether it's a customer complaint, a sales inquiry, or a partnership proposal, get three tailored response options ranked by tone -- from formal to friendly -- so you can reply faster without sacrificing quality.",
    highlights: [
      "Analyzes message sentiment and intent automatically",
      "Generates multiple response options with different tones",
      "Learns your brand voice and communication style over time",
      "Works across email, chat, and social media platforms",
    ],
    gradient: "from-cyan-500 via-blue-500 to-indigo-500",
  },
  {
    icon: UserCheck,
    title: "Lead Capture & Qualification",
    subtitle: "Turn visitors into qualified opportunities",
    description:
      "Stop losing potential customers to slow follow-ups and missed conversations. The Lead Capture system engages every website visitor with intelligent, non-intrusive prompts that collect contact information and qualify interest level in real time. Each lead is automatically scored based on engagement depth, buying intent signals, and fit with your ideal customer profile -- so your sales team focuses only on the hottest prospects.",
    highlights: [
      "Intelligent lead scoring based on behavioral signals",
      "Automatic enrichment with company and social data",
      "Custom qualification criteria tailored to your sales process",
      "Real-time notifications when high-value leads are captured",
    ],
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
  },
  {
    icon: Send,
    title: "Automated Follow-ups",
    subtitle: "Never let a lead go cold again",
    description:
      "Research shows that 80% of sales require at least five follow-ups, yet most businesses stop after one. Nexora's Automated Follow-up system builds personalized drip sequences that nurture leads through your sales funnel on autopilot. Each message is dynamically generated based on the prospect's behavior, interests, and stage in the buying journey -- ensuring every touchpoint feels personal, not automated.",
    highlights: [
      "Multi-channel sequences across email, SMS, and chat",
      "Behavior-triggered messages based on user actions",
      "A/B testing built in to optimize open and reply rates",
      "Intelligent send-time optimization for maximum engagement",
    ],
    gradient: "from-orange-500 via-amber-500 to-yellow-500",
  },
  {
    icon: CalendarCheck,
    title: "Booking Assistant",
    subtitle: "Fill your calendar without lifting a finger",
    description:
      "Eliminate the back-and-forth of scheduling forever. The Booking Assistant integrates directly with your calendar to offer real-time availability to prospects and customers. It handles timezone detection, buffer times between meetings, and even pre-meeting questionnaires -- all through a conversational interface that feels like chatting with a real assistant. Cancellations and reschedules are managed automatically with zero manual effort.",
    highlights: [
      "Real-time calendar sync with Google, Outlook, and Calendly",
      "Automatic timezone detection and conversion",
      "Custom pre-booking questionnaires for better preparation",
      "Smart conflict resolution and waitlist management",
    ],
    gradient: "from-violet-500 via-purple-500 to-fuchsia-500",
  },
  {
    icon: BarChart3,
    title: "Business Analytics",
    subtitle: "Data-driven decisions at a glance",
    description:
      "Transform raw conversation data into actionable business intelligence. The Analytics dashboard tracks every interaction, conversion, and revenue touchpoint across all your Nexora tools. Understand which channels drive the most leads, what questions customers ask most frequently, where prospects drop off in your funnel, and how your AI tools perform over time. Beautiful, real-time dashboards make complex data simple to understand and act on.",
    highlights: [
      "Real-time dashboards with conversion funnel visualization",
      "Customer sentiment tracking and trend analysis",
      "Revenue attribution across all touchpoints and channels",
      "Automated weekly reports delivered to your inbox",
    ],
    gradient: "from-rose-500 via-pink-500 to-purple-500",
  },
] as const;

function FeatureGradientBox({
  gradient,
  icon: Icon,
}: {
  gradient: string;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <div
      className={cn(
        "relative flex aspect-[4/3] w-full items-center justify-center rounded-2xl bg-gradient-to-br",
        gradient
      )}
    >
      <div className="absolute inset-0 rounded-2xl bg-black/5" />
      <Icon className="relative h-16 w-16 text-white/90 drop-shadow-lg" />
      {/* Decorative circles */}
      <div className="absolute top-4 right-4 h-20 w-20 rounded-full bg-white/10 blur-xl" />
      <div className="absolute bottom-4 left-4 h-16 w-16 rounded-full bg-white/10 blur-xl" />
    </div>
  );
}

export default function FeaturesPage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border bg-background pt-32 pb-20">
        {/* Background decoration */}
        <div
          className="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full opacity-15 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, var(--primary) 0%, transparent 70%)",
          }}
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-4 py-1.5 text-sm font-medium text-muted-foreground mb-6">
            <Zap className="h-3.5 w-3.5 text-primary" />
            Everything you need to automate
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Powerful AI Tools for{" "}
            <span className="text-gradient">Every Business</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
            Six intelligent modules that work together to automate your customer
            conversations, capture and qualify leads, and give you the analytics
            to grow faster -- all without writing a single line of code.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/demo">
              <Button size="lg" className="gap-2">
                Start Free Trial
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/pricing">
              <Button variant="outline" size="lg">
                View Pricing
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Sections — alternating layout */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="space-y-32">
          {FEATURES.map((feature, index) => {
            const isReversed = index % 2 !== 0;
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className={cn(
                  "flex flex-col items-center gap-12 lg:flex-row lg:gap-16",
                  isReversed && "lg:flex-row-reverse"
                )}
              >
                {/* Visual */}
                <div className="w-full lg:w-1/2">
                  <FeatureGradientBox
                    gradient={feature.gradient}
                    icon={feature.icon}
                  />
                </div>

                {/* Content */}
                <div className="w-full lg:w-1/2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4">
                    <Icon className="h-6 w-6" />
                  </div>

                  <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-2">
                    {feature.subtitle}
                  </p>

                  <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                    {feature.title}
                  </h2>

                  <p className="mt-4 text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {feature.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-3 text-sm text-foreground"
                      >
                        <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10">
                          <svg
                            className="h-3 w-3 text-primary"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={3}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        </div>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden border-t border-border bg-muted/30">
        <div
          className="pointer-events-none absolute inset-0 bg-dots opacity-30"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-3xl px-4 py-24 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Ready to automate your business?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
            Join thousands of businesses using Nexora AI to save time, capture
            more leads, and deliver exceptional customer experiences around the
            clock.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/demo">
              <Button size="lg" className="gap-2">
                Start Your Free Trial
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/pricing">
              <Button variant="outline" size="lg">
                Compare Plans
              </Button>
            </Link>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            No credit card required. 14-day free trial on all plans.
          </p>
        </div>
      </section>
    </main>
  );
}
