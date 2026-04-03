import * as React from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ArrowRight } from "lucide-react";

interface Lead {
  id: string;
  name: string;
  email: string;
  source: string;
  status: "New" | "Contacted" | "Qualified";
  time: string;
}

const RECENT_LEADS: Lead[] = [
  { id: "1", name: "Emma Virtanen", email: "emma@nordicspa.fi", source: "Website", status: "New", time: "12 min ago" },
  { id: "2", name: "James Mitchell", email: "james@techflow.io", source: "LinkedIn", status: "Contacted", time: "34 min ago" },
  { id: "3", name: "Maria Lopez", email: "maria@greenleaf.es", source: "Referral", status: "Qualified", time: "1h ago" },
  { id: "4", name: "Antti Korhonen", email: "antti@buildfix.fi", source: "Google Ads", status: "New", time: "2h ago" },
  { id: "5", name: "Sarah Chen", email: "sarah@brightedu.com", source: "Website", status: "Contacted", time: "3h ago" },
];

const STATUS_VARIANT: Record<Lead["status"], "default" | "warning" | "success"> = {
  New: "default",
  Contacted: "warning",
  Qualified: "success",
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

export function RecentLeads() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-base font-semibold">Recent Leads</CardTitle>
        <Link
          href="/dashboard/leads"
          className="flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          View all
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {RECENT_LEADS.map((lead) => (
            <div key={lead.id} className="flex items-center gap-3">
              <Avatar size="sm">
                <AvatarFallback>{getInitials(lead.name)}</AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">{lead.name}</p>
                <p className="truncate text-xs text-muted-foreground">{lead.email}</p>
              </div>
              <div className="hidden items-center gap-2 sm:flex">
                <span className="text-xs text-muted-foreground">{lead.source}</span>
                <Badge variant={STATUS_VARIANT[lead.status]}>{lead.status}</Badge>
              </div>
              <span className="shrink-0 text-xs text-muted-foreground">{lead.time}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
