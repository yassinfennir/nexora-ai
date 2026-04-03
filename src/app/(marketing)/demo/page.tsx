"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  CheckCircle2,
  Building2,
  Mail,
  User,
  Phone,
  MessageSquare,
  Zap,
  Clock,
  Shield,
} from "lucide-react";

const BENEFITS = [
  {
    icon: Zap,
    title: "5-minute setup",
    description: "Go live in minutes, not weeks. No code required.",
  },
  {
    icon: Clock,
    title: "24/7 automation",
    description: "Your AI works around the clock, even when you sleep.",
  },
  {
    icon: Shield,
    title: "14-day free trial",
    description: "Full access to all features. No credit card needed.",
  },
] as const;

interface FormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  businessType: string;
  message: string;
}

const INITIAL_FORM: FormData = {
  name: "",
  email: "",
  phone: "",
  company: "",
  businessType: "",
  message: "",
};

const BUSINESS_TYPES = [
  "Restaurant / Cafe",
  "Salon / Spa",
  "Clinic / Medical",
  "Auto Repair / Workshop",
  "Cleaning Service",
  "Gym / Fitness",
  "Retail / Shop",
  "Other",
] as const;

export default function DemoPage() {
  const [form, setForm] = useState<FormData>(INITIAL_FORM);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsLoading(false);
    setIsSubmitted(true);
  };

  return (
    <section className="pt-24 pb-20 sm:pt-32 sm:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left column — info */}
          <div className="flex flex-col justify-center">
            <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              See Nexora AI in action
            </h1>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Book a personalized demo and discover how AI automation can
              transform your business. We will show you exactly how Nexora AI
              captures leads, replies to customers, and books appointments —
              all on autopilot.
            </p>

            <div className="mt-10 space-y-6">
              {BENEFITS.map((benefit) => (
                <div key={benefit.title} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <benefit.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      {benefit.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex items-center gap-3 rounded-xl border border-border bg-muted/50 p-4">
              <div className="flex -space-x-2">
                {["MK", "AV", "SL"].map((initials) => (
                  <div
                    key={initials}
                    className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-background bg-primary/10 text-xs font-semibold text-primary"
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">500+</span>{" "}
                businesses already trust Nexora AI
              </p>
            </div>
          </div>

          {/* Right column — form */}
          <div>
            <Card className="border-border shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl">
                  {isSubmitted ? "Thank you!" : "Request a demo"}
                </CardTitle>
                <CardDescription>
                  {isSubmitted
                    ? "We have received your request and will get back to you within 24 hours."
                    : "Fill out the form and our team will reach out within 24 hours."}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isSubmitted ? (
                  <div className="flex flex-col items-center py-8 text-center">
                    <CheckCircle2 className="h-16 w-16 text-primary" />
                    <h3 className="mt-4 text-lg font-semibold text-foreground">
                      Demo request submitted
                    </h3>
                    <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                      Check your email for a confirmation. One of our specialists
                      will schedule a personalized walkthrough of Nexora AI for
                      your business.
                    </p>
                    <Button
                      className="mt-6"
                      variant="outline"
                      onClick={() => {
                        setIsSubmitted(false);
                        setForm(INITIAL_FORM);
                      }}
                    >
                      Submit another request
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-1.5 block text-sm font-medium text-foreground"
                      >
                        Full name *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={form.name}
                          onChange={handleChange}
                          placeholder="John Smith"
                          className="w-full rounded-lg border border-border bg-background py-2.5 pl-10 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-1.5 block text-sm font-medium text-foreground"
                      >
                        Work email *
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={form.email}
                          onChange={handleChange}
                          placeholder="john@company.com"
                          className="w-full rounded-lg border border-border bg-background py-2.5 pl-10 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                        />
                      </div>
                    </div>

                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-1.5 block text-sm font-medium text-foreground"
                      >
                        Phone number
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+358 40 123 4567"
                          className="w-full rounded-lg border border-border bg-background py-2.5 pl-10 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                        />
                      </div>
                    </div>

                    {/* Company */}
                    <div>
                      <label
                        htmlFor="company"
                        className="mb-1.5 block text-sm font-medium text-foreground"
                      >
                        Company name *
                      </label>
                      <div className="relative">
                        <Building2 className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <input
                          id="company"
                          name="company"
                          type="text"
                          required
                          value={form.company}
                          onChange={handleChange}
                          placeholder="Acme Inc."
                          className="w-full rounded-lg border border-border bg-background py-2.5 pl-10 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                        />
                      </div>
                    </div>

                    {/* Business type */}
                    <div>
                      <label
                        htmlFor="businessType"
                        className="mb-1.5 block text-sm font-medium text-foreground"
                      >
                        Business type *
                      </label>
                      <select
                        id="businessType"
                        name="businessType"
                        required
                        value={form.businessType}
                        onChange={handleChange}
                        className={cn(
                          "w-full rounded-lg border border-border bg-background py-2.5 px-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20",
                          !form.businessType
                            ? "text-muted-foreground"
                            : "text-foreground"
                        )}
                      >
                        <option value="" disabled>
                          Select your business type
                        </option>
                        {BUSINESS_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="message"
                        className="mb-1.5 block text-sm font-medium text-foreground"
                      >
                        Anything else we should know?
                      </label>
                      <div className="relative">
                        <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <textarea
                          id="message"
                          name="message"
                          rows={3}
                          value={form.message}
                          onChange={handleChange}
                          placeholder="Tell us about your business and what you need..."
                          className="w-full rounded-lg border border-border bg-background py-2.5 pl-10 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                        />
                      </div>
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full"
                      loading={isLoading}
                    >
                      Request Demo
                    </Button>

                    <p className="text-center text-xs text-muted-foreground">
                      By submitting this form you agree to our{" "}
                      <a href="#" className="underline hover:text-foreground">
                        Privacy Policy
                      </a>
                      .
                    </p>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
