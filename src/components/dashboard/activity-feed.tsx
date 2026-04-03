import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  UserPlus,
  MessageSquare,
  CalendarCheck,
  Bot,
  Star,
  Mail,
  FileText,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Activity {
  id: string;
  icon: React.ElementType;
  iconColor: string;
  iconBg: string;
  text: string;
  time: string;
}

const ACTIVITIES: Activity[] = [
  {
    id: "1",
    icon: UserPlus,
    iconColor: "text-blue-600",
    iconBg: "bg-blue-100 dark:bg-blue-900/30",
    text: "New lead captured: Emma Virtanen from nordicspa.fi",
    time: "12 min ago",
  },
  {
    id: "2",
    icon: Bot,
    iconColor: "text-purple-600",
    iconBg: "bg-purple-100 dark:bg-purple-900/30",
    text: "AI auto-reply sent to James Mitchell",
    time: "34 min ago",
  },
  {
    id: "3",
    icon: CalendarCheck,
    iconColor: "text-emerald-600",
    iconBg: "bg-emerald-100 dark:bg-emerald-900/30",
    text: "Booking confirmed: Maria Lopez - Consultation call",
    time: "1h ago",
  },
  {
    id: "4",
    icon: Star,
    iconColor: "text-amber-600",
    iconBg: "bg-amber-100 dark:bg-amber-900/30",
    text: "5-star review request sent to Antti Korhonen",
    time: "2h ago",
  },
  {
    id: "5",
    icon: MessageSquare,
    iconColor: "text-sky-600",
    iconBg: "bg-sky-100 dark:bg-sky-900/30",
    text: "New conversation started with Sarah Chen",
    time: "3h ago",
  },
  {
    id: "6",
    icon: Mail,
    iconColor: "text-rose-600",
    iconBg: "bg-rose-100 dark:bg-rose-900/30",
    text: "Follow-up email scheduled for BuildFix Oy",
    time: "4h ago",
  },
  {
    id: "7",
    icon: FileText,
    iconColor: "text-indigo-600",
    iconBg: "bg-indigo-100 dark:bg-indigo-900/30",
    text: "Offer generated for GreenLeaf Restaurant",
    time: "5h ago",
  },
  {
    id: "8",
    icon: Zap,
    iconColor: "text-orange-600",
    iconBg: "bg-orange-100 dark:bg-orange-900/30",
    text: "AI chatbot resolved 3 customer queries",
    time: "6h ago",
  },
];

export function ActivityFeed() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base font-semibold">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {ACTIVITIES.map((activity, index) => {
            const Icon = activity.icon;
            return (
              <div key={activity.id} className="flex gap-3">
                {/* Timeline line */}
                <div className="flex flex-col items-center">
                  <div
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                      activity.iconBg
                    )}
                  >
                    <Icon className={cn("h-4 w-4", activity.iconColor)} />
                  </div>
                  {index < ACTIVITIES.length - 1 && (
                    <div className="mt-1 h-full w-px bg-border" />
                  )}
                </div>
                {/* Content */}
                <div className="pb-4">
                  <p className="text-sm text-foreground">{activity.text}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{activity.time}</p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
