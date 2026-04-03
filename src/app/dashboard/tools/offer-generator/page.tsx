"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sparkles, Copy, Check } from "lucide-react";

const BUSINESS_TYPES = [
  "Restaurant",
  "Salon & Spa",
  "Gym & Fitness",
  "Auto Repair",
  "Real Estate",
  "E-commerce",
  "Consulting",
  "Other",
] as const;

const DEMO_OFFER = `LIMITED TIME OFFER -- Website + AI Automation Package

Transform your restaurant's online presence with a complete digital upgrade:

WHAT'S INCLUDED:
- Custom responsive website with online menu and ordering
- AI chatbot for instant customer support (24/7)
- Automated booking system with SMS reminders
- Google Business optimization for local SEO
- Social media integration

SPECIAL PRICING:
Regular price: EUR 1,499
Launch offer: EUR 799 (save 47%)

BONUS: First 3 months of AI chatbot hosting included free (EUR 240 value)

WHY ACT NOW:
- Limited to 5 businesses this month
- 48-hour delivery guarantee
- 30-day money-back guarantee
- Free consultation call included

This offer is designed specifically for restaurants looking to increase online orders and reduce no-shows with automated reminders.

Ready to get started? Reply to this message or book a free call at elfennir.com`;

export default function OfferGeneratorPage() {
  const [businessType, setBusinessType] = React.useState("");
  const [service, setService] = React.useState("");
  const [audience, setAudience] = React.useState("");
  const [offer, setOffer] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [copied, setCopied] = React.useState(false);

  function handleGenerate() {
    if (!businessType || !service.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setOffer(DEMO_OFFER);
      setLoading(false);
    }, 1500);
  }

  function handleCopy() {
    navigator.clipboard.writeText(offer);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Offer Generator</h2>
        <p className="text-sm text-muted-foreground">
          Create compelling, personalized offers that convert
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Input */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Offer Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Business Type</label>
              <div className="flex flex-wrap gap-2">
                {BUSINESS_TYPES.map((type) => (
                  <button
                    key={type}
                    onClick={() => setBusinessType(type)}
                    className={cn(
                      "rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
                      businessType === type
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    )}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Service Description
              </label>
              <textarea
                placeholder="Describe the service you want to offer..."
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="flex min-h-24 w-full rounded-md border border-border bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 resize-none"
                rows={4}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Target Audience
              </label>
              <Input
                placeholder="e.g., Local restaurants in Helsinki"
                value={audience}
                onChange={(e) => setAudience(e.target.value)}
              />
            </div>

            <Button
              onClick={handleGenerate}
              loading={loading}
              disabled={!businessType || !service.trim()}
              className="w-full"
            >
              <Sparkles className="h-4 w-4" />
              Generate Offer
            </Button>
          </CardContent>
        </Card>

        {/* Output */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Generated Offer</CardTitle>
            {offer && (
              <Button variant="ghost" size="sm" onClick={handleCopy}>
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-600" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                {copied ? "Copied" : "Copy"}
              </Button>
            )}
          </CardHeader>
          <CardContent>
            {offer ? (
              <div className="whitespace-pre-wrap rounded-lg bg-muted p-4 text-sm leading-relaxed text-foreground">
                {offer}
              </div>
            ) : (
              <div className="flex min-h-60 items-center justify-center rounded-lg border border-dashed border-border">
                <p className="text-sm text-muted-foreground">
                  Your generated offer will appear here
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
