import {
  MessageSquare,
  UserPlus,
  Reply,
  Clock,
  CalendarCheck,
  BarChart3,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const FEATURES = [
  {
    icon: MessageSquare,
    title: "AI Chatbot",
    description:
      "Engage visitors 24/7 with an intelligent chatbot that answers questions, qualifies leads, and speaks your customers' language.",
  },
  {
    icon: UserPlus,
    title: "Lead Capture",
    description:
      "Automatically collect and organize customer information from every conversation, form submission, and website visit.",
  },
  {
    icon: Reply,
    title: "Smart Replies",
    description:
      "AI generates personalized, on-brand responses to customer inquiries in seconds — across email, chat, and social media.",
  },
  {
    icon: Clock,
    title: "Automated Follow-ups",
    description:
      "Never lose a lead again. Automated email and SMS sequences nurture prospects until they become paying customers.",
  },
  {
    icon: CalendarCheck,
    title: "Booking Assistant",
    description:
      "Let customers book appointments directly through the chatbot. Syncs with your calendar and sends automatic reminders.",
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description:
      "Track leads, conversions, response times, and revenue impact in real time. Make data-driven decisions for growth.",
  },
] as const;

export function FeaturesGrid() {
  return (
    <section id="features" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Features
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Everything your business needs
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            A complete AI automation suite designed specifically for local
            businesses. Set it up once, let it work for you forever.
          </p>
        </div>

        {/* Feature cards grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <Card
              key={feature.title}
              className="group relative overflow-hidden border-border/60 bg-card transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
            >
              <CardContent className="p-6">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <feature.icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
