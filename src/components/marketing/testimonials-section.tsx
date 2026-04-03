import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Since installing Nexora AI, our restaurant gets 40% more reservations. The chatbot handles everything — menu questions, hours, allergies — and customers love the instant replies.",
    name: "Maria Korhonen",
    role: "Owner",
    company: "Taste of Helsinki",
    initials: "MK",
  },
  {
    quote:
      "We used to miss so many calls and online inquiries. Now Nexora captures every single lead. Our booking rate doubled in the first month. Absolutely worth every cent.",
    name: "Antti Virtanen",
    role: "Managing Director",
    company: "Pristine Clean Oy",
    initials: "AV",
  },
  {
    quote:
      "Our clients book appointments directly through the AI assistant, even at midnight. It has completely eliminated no-shows with its automatic reminders. Game changer for our salon.",
    name: "Sofia Lindqvist",
    role: "Salon Owner",
    company: "Glow Studio",
    initials: "SL",
  },
  {
    quote:
      "Nexora AI answers patient questions instantly and schedules appointments 24/7. Our front desk staff can finally focus on the patients who are actually in the clinic.",
    name: "Dr. Juhani Laine",
    role: "Clinic Director",
    company: "Nordic Health Clinic",
    initials: "JL",
  },
  {
    quote:
      "The follow-up automation alone paid for the subscription in week one. Customers who ghosted us are now replying and booking services. The ROI is unbelievable.",
    name: "Tomas Eriksson",
    role: "Operations Manager",
    company: "QuickFix Auto",
    initials: "TE",
  },
  {
    quote:
      "I was skeptical about AI for my barbershop, but the setup took 5 minutes and the bot sounds just like us. Walk-ins are up, online bookings tripled. My only regret is not starting sooner.",
    name: "Omar Hassan",
    role: "Owner",
    company: "Classic Cuts Barber",
    initials: "OH",
  },
];

function StarRating() {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <section className="py-20 sm:py-28 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Testimonials
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Loved by business owners
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Real results from real businesses. Here is what our customers say.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((testimonial) => (
            <Card
              key={testimonial.name}
              className="border-border/60 bg-card transition-shadow hover:shadow-md"
            >
              <CardContent className="p-6">
                <StarRating />
                <blockquote className="mt-4 text-sm text-foreground leading-relaxed">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                    {testimonial.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
