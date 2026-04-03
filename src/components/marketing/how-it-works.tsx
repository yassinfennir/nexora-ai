import { PlugZap, Bot, TrendingUp } from "lucide-react";

const STEPS = [
  {
    number: "01",
    icon: PlugZap,
    title: "Connect your business",
    description:
      "Add your website URL and business details. Our AI scans your site, learns your services, pricing, and brand voice in minutes.",
  },
  {
    number: "02",
    icon: Bot,
    title: "AI starts working",
    description:
      "Your AI assistant goes live instantly — answering customer questions, capturing leads, booking appointments, and sending follow-ups.",
  },
  {
    number: "03",
    icon: TrendingUp,
    title: "Watch your business grow",
    description:
      "More leads, faster response times, happier customers. Track everything on your dashboard and watch revenue climb week over week.",
  },
] as const;

export function HowItWorks() {
  return (
    <section className="py-20 sm:py-28 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            How it works
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Up and running in 3 simple steps
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            No technical skills needed. Get started in under 5 minutes.
          </p>
        </div>

        {/* Steps */}
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <div key={step.number} className="relative text-center">
              {/* Connector line (hidden on mobile and last item) */}
              {index < STEPS.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-[80%] border-t-2 border-dashed border-border" />
              )}

              <div className="relative inline-flex flex-col items-center">
                {/* Number badge */}
                <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-card border border-border shadow-sm">
                  <step.icon className="h-10 w-10 text-primary" />
                </div>
                <span className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground shadow-md">
                  {step.number}
                </span>
              </div>

              <h3 className="mt-6 text-xl font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-3 max-w-sm mx-auto text-sm text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
