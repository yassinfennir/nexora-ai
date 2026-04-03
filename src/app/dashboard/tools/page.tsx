import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Bot,
  MessageSquare,
  Clock,
  CalendarCheck,
  Star,
  FileText,
  UserPlus,
  BarChart3,
} from "lucide-react";

interface Tool {
  slug: string;
  title: string;
  description: string;
  icon: React.ElementType;
  iconColor: string;
  iconBg: string;
}

const AI_TOOLS: Tool[] = [
  {
    slug: "chatbot",
    title: "AI Chatbot",
    description: "Deploy an intelligent chatbot that answers customer questions 24/7 and captures leads automatically.",
    icon: Bot,
    iconColor: "text-purple-600",
    iconBg: "bg-purple-100 dark:bg-purple-900/30",
  },
  {
    slug: "reply-generator",
    title: "Reply Generator",
    description: "Generate professional replies to customer messages in seconds with customizable tone and style.",
    icon: MessageSquare,
    iconColor: "text-blue-600",
    iconBg: "bg-blue-100 dark:bg-blue-900/30",
  },
  {
    slug: "follow-up",
    title: "Follow-up Automator",
    description: "Automatically send personalized follow-up sequences to nurture leads and close deals faster.",
    icon: Clock,
    iconColor: "text-amber-600",
    iconBg: "bg-amber-100 dark:bg-amber-900/30",
  },
  {
    slug: "booking",
    title: "Booking Assistant",
    description: "Let AI handle appointment scheduling, reminders, and calendar management seamlessly.",
    icon: CalendarCheck,
    iconColor: "text-emerald-600",
    iconBg: "bg-emerald-100 dark:bg-emerald-900/30",
  },
  {
    slug: "review-request",
    title: "Review Request",
    description: "Automatically request reviews from satisfied customers at the perfect moment to boost ratings.",
    icon: Star,
    iconColor: "text-yellow-600",
    iconBg: "bg-yellow-100 dark:bg-yellow-900/30",
  },
  {
    slug: "offer-generator",
    title: "Offer Generator",
    description: "Create compelling, personalized offers and proposals that convert prospects into paying clients.",
    icon: FileText,
    iconColor: "text-rose-600",
    iconBg: "bg-rose-100 dark:bg-rose-900/30",
  },
  {
    slug: "lead-capture",
    title: "Lead Capture",
    description: "Smart forms and widgets that qualify and capture leads with AI-powered conversation flows.",
    icon: UserPlus,
    iconColor: "text-sky-600",
    iconBg: "bg-sky-100 dark:bg-sky-900/30",
  },
  {
    slug: "analytics-ai",
    title: "Analytics AI",
    description: "Get AI-powered insights on your business performance, trends, and actionable recommendations.",
    icon: BarChart3,
    iconColor: "text-indigo-600",
    iconBg: "bg-indigo-100 dark:bg-indigo-900/30",
  },
];

export default function ToolsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">AI Tools</h2>
        <p className="text-sm text-muted-foreground">
          Supercharge your business with AI-powered tools
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {AI_TOOLS.map((tool) => {
          const Icon = tool.icon;
          const href = `/dashboard/tools/${tool.slug}`;

          return (
            <Card key={tool.slug} className="group transition-shadow hover:shadow-md">
              <CardContent className="flex flex-col p-6">
                <div
                  className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${tool.iconBg}`}
                >
                  <Icon className={`h-6 w-6 ${tool.iconColor}`} />
                </div>
                <h3 className="text-base font-semibold text-foreground">{tool.title}</h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {tool.description}
                </p>
                <Link href={href} className="mt-4">
                  <Button variant="outline" size="sm" className="w-full">
                    Use Tool
                  </Button>
                </Link>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
