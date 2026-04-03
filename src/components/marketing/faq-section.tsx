"use client";

import { useState, useCallback } from "react";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How long does it take to set up Nexora AI?",
    answer:
      "Most businesses are fully set up in under 5 minutes. Simply enter your website URL and business details — our AI automatically learns your services, pricing, and brand voice. No coding or technical skills required.",
  },
  {
    question: "Will the chatbot sound like my business?",
    answer:
      "Absolutely. Nexora AI analyzes your website, brand tone, and the information you provide to create responses that feel authentic to your business. You can also customize the tone, add specific FAQs, and review conversations at any time.",
  },
  {
    question: "What types of businesses use Nexora AI?",
    answer:
      "Nexora AI is built for local service businesses — restaurants, salons, clinics, repair shops, cleaning companies, gyms, barbershops, and more. Any business that relies on customer inquiries and bookings benefits from our platform.",
  },
  {
    question: "Can I try Nexora AI for free?",
    answer:
      "Yes. Every plan includes a 14-day free trial with full access to all features. No credit card required to start. Cancel anytime if it is not the right fit for your business.",
  },
  {
    question: "Does Nexora AI integrate with my existing tools?",
    answer:
      "Yes. We integrate with popular CRMs, calendar apps (Google Calendar, Outlook), email platforms, WhatsApp, and more. The Business plan also includes full API access and custom webhook support.",
  },
  {
    question: "How does the AI handle questions it cannot answer?",
    answer:
      "When the AI encounters a question outside its training, it gracefully lets the customer know and offers to connect them with a human team member. You get notified instantly via email or SMS so you never miss an important inquiry.",
  },
  {
    question: "Is my data secure?",
    answer:
      "We take data security seriously. All data is encrypted in transit and at rest. We are GDPR-compliant, host on EU servers, and never share your customer data with third parties. You own your data, always.",
  },
  {
    question: "Can I cancel or change my plan at any time?",
    answer:
      "Yes. You can upgrade, downgrade, or cancel your subscription at any time from your dashboard. There are no long-term contracts or hidden fees. If you cancel, you retain access until the end of your billing period.",
  },
];

function FaqAccordionItem({ item, isOpen, onToggle }: {
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-border last:border-b-0">
      <button
        type="button"
        className="flex w-full items-center justify-between py-5 text-left"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span className="text-sm font-medium text-foreground pr-4 sm:text-base">
          {item.question}
        </span>
        <ChevronDown
          className={cn(
            "h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200",
            isOpen && "rotate-180"
          )}
        />
      </button>
      <div
        className={cn(
          "grid transition-all duration-200",
          isOpen ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]"
        )}
      >
        <div className="overflow-hidden">
          <p className="text-sm text-muted-foreground leading-relaxed pr-8">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = useCallback((index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  }, []);

  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          {/* Section header */}
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              FAQ
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Frequently asked questions
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Everything you need to know about Nexora AI.
            </p>
          </div>

          {/* Accordion */}
          <div className="mt-12 divide-y divide-border rounded-2xl border border-border bg-card p-2 sm:p-6">
            {FAQ_ITEMS.map((item, index) => (
              <FaqAccordionItem
                key={item.question}
                item={item}
                isOpen={openIndex === index}
                onToggle={() => handleToggle(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
