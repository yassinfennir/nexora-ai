import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export function CtaSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-indigo-600 to-blue-600 px-6 py-16 text-center shadow-2xl sm:px-16 sm:py-24">
          {/* Decorative elements */}
          <div className="absolute inset-0 bg-grid opacity-10" />
          <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

          <div className="relative">
            <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
              <Sparkles className="h-6 w-6 text-white" />
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Ready to grow your business?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-lg text-indigo-100 leading-relaxed">
              Join 500+ businesses already using Nexora AI to automate customer
              interactions, capture more leads, and increase revenue.
            </p>

            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button
                size="lg"
                className="w-full sm:w-auto gap-2 bg-white text-primary hover:bg-white/90 text-base px-8 font-semibold"
                asChild
              >
                <Link href="/demo">
                  Start Free Trial
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto gap-2 border-white/30 text-white hover:bg-white/10 hover:text-white text-base px-8"
                asChild
              >
                <Link href="/demo">Book a Demo</Link>
              </Button>
            </div>

            <p className="mt-4 text-sm text-indigo-200">
              No credit card required. 14-day free trial on all plans.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
