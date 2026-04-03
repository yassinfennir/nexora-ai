"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, CreditCard, Zap } from "lucide-react";

interface Plan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  current?: boolean;
  popular?: boolean;
}

const PLANS: Plan[] = [
  {
    name: "Starter",
    price: "$29",
    period: "/month",
    description: "For small businesses getting started",
    features: [
      "Up to 100 leads/month",
      "500 AI messages",
      "1 team member",
      "Basic analytics",
      "Email support",
    ],
  },
  {
    name: "Pro",
    price: "$79",
    period: "/month",
    description: "For growing businesses that need more power",
    features: [
      "Up to 1,000 leads/month",
      "5,000 AI messages",
      "5 team members",
      "Advanced analytics",
      "Priority support",
      "Custom AI training",
      "API access",
    ],
    current: true,
    popular: true,
  },
  {
    name: "Enterprise",
    price: "$199",
    period: "/month",
    description: "For large teams with advanced needs",
    features: [
      "Unlimited leads",
      "Unlimited AI messages",
      "Unlimited team members",
      "Custom analytics",
      "Dedicated support",
      "Custom AI training",
      "Full API access",
      "White-label options",
      "SLA guarantee",
    ],
  },
];

interface UsageMeter {
  label: string;
  used: number;
  limit: number;
  unit: string;
}

const USAGE: UsageMeter[] = [
  { label: "AI Messages", used: 3247, limit: 5000, unit: "messages" },
  { label: "Leads Captured", used: 682, limit: 1000, unit: "leads" },
  { label: "Team Members", used: 3, limit: 5, unit: "members" },
];

export default function BillingPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Billing</h2>
        <p className="text-sm text-muted-foreground">
          Manage your subscription and usage
        </p>
      </div>

      {/* Current plan */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-base">Current Plan</CardTitle>
            <CardDescription>You are on the Pro plan</CardDescription>
          </div>
          <Badge variant="default" className="text-sm">Pro</Badge>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-3xl font-bold text-foreground">
              $79<span className="text-base font-normal text-muted-foreground">/month</span>
            </p>
            <p className="text-sm text-muted-foreground">Next billing date: May 3, 2026</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <CreditCard className="h-4 w-4" />
              Manage Billing
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Usage */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Usage This Month</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          {USAGE.map((meter) => {
            const percentage = Math.round((meter.used / meter.limit) * 100);
            const isHigh = percentage > 80;
            return (
              <div key={meter.label} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-foreground">{meter.label}</span>
                  <span className="text-muted-foreground">
                    {meter.used.toLocaleString()} / {meter.limit.toLocaleString()} {meter.unit}
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all",
                      isHigh ? "bg-warning" : "bg-primary"
                    )}
                    style={{ width: `${Math.min(percentage, 100)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Plans */}
      <div>
        <h3 className="mb-4 text-lg font-semibold text-foreground">All Plans</h3>
        <div className="grid gap-4 md:grid-cols-3">
          {PLANS.map((plan) => (
            <Card
              key={plan.name}
              className={cn(
                "relative",
                plan.popular && "border-primary shadow-md"
              )}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge variant="default">Most Popular</Badge>
                </div>
              )}
              <CardContent className="p-6">
                <h4 className="text-lg font-semibold text-foreground">{plan.name}</h4>
                <p className="mt-1 text-sm text-muted-foreground">{plan.description}</p>
                <p className="mt-4 text-3xl font-bold text-foreground">
                  {plan.price}
                  <span className="text-base font-normal text-muted-foreground">
                    {plan.period}
                  </span>
                </p>
                <ul className="mt-4 space-y-2.5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  className="mt-6 w-full"
                  variant={plan.current ? "outline" : "default"}
                  disabled={plan.current}
                >
                  {plan.current ? (
                    "Current Plan"
                  ) : (
                    <>
                      <Zap className="h-4 w-4" />
                      Upgrade
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
