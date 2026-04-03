"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Check } from "lucide-react";

const ANNUAL_DISCOUNT = 0.8;

interface PlanFeature {
  text: string;
  included: boolean;
}

interface Plan {
  name: string;
  description: string;
  monthlyPrice: number;
  popular: boolean;
  features: PlanFeature[];
  cta: string;
}

const PLANS: Plan[] = [
  {
    name: "Starter",
    description: "Perfect for small businesses getting started with AI automation.",
    monthlyPrice: 49,
    popular: false,
    cta: "Start Free Trial",
    features: [
      { text: "1 AI Chatbot", included: true },
      { text: "500 conversations/month", included: true },
      { text: "Lead capture forms", included: true },
      { text: "Email notifications", included: true },
      { text: "Basic analytics", included: true },
      { text: "Email support", included: true },
      { text: "Smart replies", included: false },
      { text: "Booking assistant", included: false },
    ],
  },
  {
    name: "Pro",
    description: "For growing businesses that want to maximize every customer interaction.",
    monthlyPrice: 99,
    popular: true,
    cta: "Start Free Trial",
    features: [
      { text: "3 AI Chatbots", included: true },
      { text: "Unlimited conversations", included: true },
      { text: "Lead capture + CRM sync", included: true },
      { text: "Email & SMS notifications", included: true },
      { text: "Advanced analytics", included: true },
      { text: "Priority support", included: true },
      { text: "Smart replies (AI)", included: true },
      { text: "Booking assistant", included: true },
    ],
  },
  {
    name: "Business",
    description: "For established businesses ready to fully automate customer operations.",
    monthlyPrice: 199,
    popular: false,
    cta: "Contact Sales",
    features: [
      { text: "Unlimited AI Chatbots", included: true },
      { text: "Unlimited conversations", included: true },
      { text: "Full CRM integration", included: true },
      { text: "Multi-channel (email, SMS, WhatsApp)", included: true },
      { text: "Custom analytics & reports", included: true },
      { text: "Dedicated account manager", included: true },
      { text: "Advanced AI training", included: true },
      { text: "API access + webhooks", included: true },
    ],
  },
];

export function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(false);

  const getPrice = (monthly: number) =>
    isAnnual ? Math.round(monthly * ANNUAL_DISCOUNT) : monthly;

  return (
    <section id="pricing" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Pricing
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Start free. Upgrade when you need more power. Cancel anytime.
          </p>
        </div>

        {/* Billing toggle */}
        <div className="mt-10 flex items-center justify-center gap-3">
          <span
            className={cn(
              "text-sm font-medium transition-colors",
              !isAnnual ? "text-foreground" : "text-muted-foreground"
            )}
          >
            Monthly
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={isAnnual}
            onClick={() => setIsAnnual(!isAnnual)}
            className={cn(
              "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors",
              isAnnual ? "bg-primary" : "bg-muted-foreground/30"
            )}
          >
            <span
              className={cn(
                "pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-sm ring-0 transition-transform",
                isAnnual ? "translate-x-5" : "translate-x-0"
              )}
            />
          </button>
          <span
            className={cn(
              "text-sm font-medium transition-colors",
              isAnnual ? "text-foreground" : "text-muted-foreground"
            )}
          >
            Annual
          </span>
          {isAnnual && (
            <Badge variant="success" className="text-xs">
              Save 20%
            </Badge>
          )}
        </div>

        {/* Pricing cards */}
        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <Card
              key={plan.name}
              className={cn(
                "relative flex flex-col transition-all duration-300",
                plan.popular
                  ? "border-primary shadow-lg shadow-primary/10 scale-[1.02]"
                  : "border-border hover:border-primary/30 hover:shadow-md"
              )}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="px-3 py-1 text-xs shadow-sm">
                    Most Popular
                  </Badge>
                </div>
              )}

              <CardHeader className="pb-2">
                <CardTitle className="text-xl">{plan.name}</CardTitle>
                <CardDescription className="text-sm leading-relaxed">
                  {plan.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex flex-1 flex-col">
                {/* Price */}
                <div className="mt-2 mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-foreground">
                      &euro;{getPrice(plan.monthlyPrice)}
                    </span>
                    <span className="text-sm text-muted-foreground">/month</span>
                  </div>
                  {isAnnual && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      Billed annually (&euro;{getPrice(plan.monthlyPrice) * 12}/year)
                    </p>
                  )}
                </div>

                {/* Features */}
                <ul className="flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature.text}
                      className={cn(
                        "flex items-start gap-2.5 text-sm",
                        feature.included
                          ? "text-foreground"
                          : "text-muted-foreground/50 line-through"
                      )}
                    >
                      <Check
                        className={cn(
                          "mt-0.5 h-4 w-4 shrink-0",
                          feature.included ? "text-primary" : "text-muted-foreground/30"
                        )}
                      />
                      {feature.text}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button
                  className="mt-8 w-full"
                  variant={plan.popular ? "default" : "outline"}
                  size="lg"
                  asChild
                >
                  <Link href="/demo">{plan.cta}</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
