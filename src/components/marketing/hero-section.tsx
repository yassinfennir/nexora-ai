"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Users, Building2, Star } from "lucide-react";

const STATS = [
  { icon: Users, value: "10K+", label: "Leads captured" },
  { icon: Building2, value: "500+", label: "Businesses automated" },
  { icon: Star, value: "98%", label: "Customer satisfaction" },
] as const;

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-24">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[600px] w-[800px] rounded-full bg-primary/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <div className="animate-fade-in-up mb-6 flex justify-center">
            <Badge
              variant="secondary"
              className="gap-1.5 px-4 py-1.5 text-sm font-medium border border-primary/20 bg-primary/5 text-primary"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Trusted by 500+ businesses
            </Badge>
          </div>

          {/* Headline */}
          <h1 className="animate-fade-in-up text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Automate Your Business.{" "}
            <span className="text-gradient">Get More Customers.</span>
          </h1>

          {/* Subheadline */}
          <p className="animate-fade-in-up mx-auto mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed sm:text-xl" style={{ animationDelay: "0.1s" }}>
            AI-powered automation that captures leads, replies to customers, books
            appointments, and grows your revenue — while you focus on running your
            business.
          </p>

          {/* CTAs */}
          <div className="animate-fade-in-up mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center" style={{ animationDelay: "0.2s" }}>
            <Button size="lg" className="w-full sm:w-auto gap-2 text-base px-8" asChild>
              <Link href="/demo">
                Start Free Trial
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto gap-2 text-base px-8"
              asChild
            >
              <Link href="/demo">
                <Play className="h-4 w-4" />
                Book a Demo
              </Link>
            </Button>
          </div>

          {/* No credit card note */}
          <p className="mt-4 text-sm text-muted-foreground">
            No credit card required. 14-day free trial.
          </p>
        </div>

        {/* Stats bar */}
        <div className="animate-fade-in-up mx-auto mt-16 max-w-2xl" style={{ animationDelay: "0.3s" }}>
          <div className="grid grid-cols-3 divide-x divide-border rounded-2xl border border-border bg-card p-6 shadow-sm">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-1 px-4">
                <stat.icon className="h-5 w-5 text-primary mb-1" />
                <span className="text-2xl font-bold text-foreground sm:text-3xl">
                  {stat.value}
                </span>
                <span className="text-xs text-muted-foreground sm:text-sm">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
