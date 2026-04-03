import type { Metadata } from "next";
import { PricingSection } from "@/components/marketing/pricing-section";
import { FaqSection } from "@/components/marketing/faq-section";
import { CtaSection } from "@/components/marketing/cta-section";
import { Check, X } from "lucide-react";

export const metadata: Metadata = {
  title: "Pricing — Nexora AI",
  description:
    "Simple, transparent pricing for AI-powered business automation. Start free, upgrade when you need more.",
};

const COMPARISON_FEATURES = [
  { feature: "AI Chatbots", starter: "1", pro: "3", business: "Unlimited" },
  { feature: "Monthly conversations", starter: "500", pro: "Unlimited", business: "Unlimited" },
  { feature: "Lead capture", starter: true, pro: true, business: true },
  { feature: "Email notifications", starter: true, pro: true, business: true },
  { feature: "SMS notifications", starter: false, pro: true, business: true },
  { feature: "WhatsApp integration", starter: false, pro: false, business: true },
  { feature: "Smart AI replies", starter: false, pro: true, business: true },
  { feature: "Booking assistant", starter: false, pro: true, business: true },
  { feature: "CRM integration", starter: false, pro: "Basic", business: "Full" },
  { feature: "Analytics", starter: "Basic", pro: "Advanced", business: "Custom" },
  { feature: "API access", starter: false, pro: false, business: true },
  { feature: "Webhooks", starter: false, pro: false, business: true },
  { feature: "Custom AI training", starter: false, pro: false, business: true },
  { feature: "Dedicated account manager", starter: false, pro: false, business: true },
  { feature: "Support", starter: "Email", pro: "Priority", business: "Dedicated" },
] as const;

function CellValue({ value }: { value: boolean | string }) {
  if (value === true) {
    return <Check className="mx-auto h-5 w-5 text-primary" />;
  }
  if (value === false) {
    return <X className="mx-auto h-5 w-5 text-muted-foreground/30" />;
  }
  return <span className="text-sm text-foreground font-medium">{value}</span>;
}

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-24 pb-8 sm:pt-32 sm:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            Choose the right plan for your business
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Start with a 14-day free trial. No credit card required. Upgrade,
            downgrade, or cancel anytime.
          </p>
        </div>
      </section>

      <PricingSection />

      {/* Comparison table */}
      <section className="py-20 sm:py-28 bg-muted/30">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-foreground sm:text-3xl">
            Compare plans in detail
          </h2>

          <div className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse">
              <thead>
                <tr className="border-b border-border">
                  <th className="py-4 pr-4 text-left text-sm font-semibold text-foreground">
                    Feature
                  </th>
                  <th className="py-4 px-4 text-center text-sm font-semibold text-foreground">
                    Starter
                  </th>
                  <th className="py-4 px-4 text-center text-sm font-semibold text-primary">
                    Pro
                  </th>
                  <th className="py-4 pl-4 text-center text-sm font-semibold text-foreground">
                    Business
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_FEATURES.map((row) => (
                  <tr key={row.feature} className="border-b border-border/60">
                    <td className="py-3.5 pr-4 text-sm text-muted-foreground">
                      {row.feature}
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <CellValue value={row.starter} />
                    </td>
                    <td className="py-3.5 px-4 text-center bg-primary/[0.02]">
                      <CellValue value={row.pro} />
                    </td>
                    <td className="py-3.5 pl-4 text-center">
                      <CellValue value={row.business} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <FaqSection />
      <CtaSection />
    </>
  );
}
