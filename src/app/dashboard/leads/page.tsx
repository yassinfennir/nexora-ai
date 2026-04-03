"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Plus, Search, Filter } from "lucide-react";

type LeadStatus = "New" | "Contacted" | "Qualified" | "Won" | "Lost";

interface Lead {
  id: string;
  name: string;
  email: string;
  source: string;
  status: LeadStatus;
  score: number;
  date: string;
}

const STATUS_CONFIG: Record<LeadStatus, { variant: "default" | "warning" | "success" | "destructive" | "secondary" }> = {
  New: { variant: "default" },
  Contacted: { variant: "warning" },
  Qualified: { variant: "success" },
  Won: { variant: "success" },
  Lost: { variant: "destructive" },
};

const LEADS: Lead[] = [
  { id: "1", name: "Emma Virtanen", email: "emma@nordicspa.fi", source: "Website", status: "New", score: 85, date: "Apr 3, 2026" },
  { id: "2", name: "James Mitchell", email: "james@techflow.io", source: "LinkedIn", status: "Contacted", score: 72, date: "Apr 3, 2026" },
  { id: "3", name: "Maria Lopez", email: "maria@greenleaf.es", source: "Referral", status: "Qualified", score: 91, date: "Apr 2, 2026" },
  { id: "4", name: "Antti Korhonen", email: "antti@buildfix.fi", source: "Google Ads", status: "New", score: 68, date: "Apr 2, 2026" },
  { id: "5", name: "Sarah Chen", email: "sarah@brightedu.com", source: "Website", status: "Won", score: 95, date: "Apr 1, 2026" },
  { id: "6", name: "Mikko Heikkinen", email: "mikko@fitzone.fi", source: "Cold Email", status: "Contacted", score: 54, date: "Apr 1, 2026" },
  { id: "7", name: "Laura Maki", email: "laura@beautybox.fi", source: "Instagram", status: "Qualified", score: 88, date: "Mar 31, 2026" },
  { id: "8", name: "David Kim", email: "david@seomaster.com", source: "Referral", status: "New", score: 76, date: "Mar 31, 2026" },
  { id: "9", name: "Sofia Andersson", email: "sofia@cleanpro.se", source: "Website", status: "Lost", score: 42, date: "Mar 30, 2026" },
  { id: "10", name: "Omar Hassan", email: "omar@fastfood.fi", source: "Google Ads", status: "Won", score: 93, date: "Mar 30, 2026" },
  { id: "11", name: "Anna Koskinen", email: "anna@yogaflow.fi", source: "LinkedIn", status: "Contacted", score: 65, date: "Mar 29, 2026" },
  { id: "12", name: "Thomas Weber", email: "thomas@autohaus.de", source: "Cold Email", status: "New", score: 58, date: "Mar 29, 2026" },
  { id: "13", name: "Yuki Tanaka", email: "yuki@sushiworld.fi", source: "Website", status: "Qualified", score: 82, date: "Mar 28, 2026" },
  { id: "14", name: "Elena Petrov", email: "elena@dancefit.com", source: "Instagram", status: "Contacted", score: 71, date: "Mar 28, 2026" },
  { id: "15", name: "Alex Nurmi", email: "alex@codelab.fi", source: "Referral", status: "Won", score: 97, date: "Mar 27, 2026" },
];

const FILTERS: LeadStatus[] = ["New", "Contacted", "Qualified", "Won", "Lost"];

function getInitials(name: string): string {
  return name.split(" ").map((n) => n[0]).join("").toUpperCase();
}

function getScoreColor(score: number): string {
  if (score >= 80) return "text-emerald-600";
  if (score >= 60) return "text-amber-600";
  return "text-destructive";
}

export default function LeadsPage() {
  const [search, setSearch] = React.useState("");
  const [activeFilter, setActiveFilter] = React.useState<LeadStatus | "All">("All");

  const filtered = React.useMemo(() => {
    return LEADS.filter((lead) => {
      const matchesSearch =
        lead.name.toLowerCase().includes(search.toLowerCase()) ||
        lead.email.toLowerCase().includes(search.toLowerCase());
      const matchesFilter = activeFilter === "All" || lead.status === activeFilter;
      return matchesSearch && matchesFilter;
    });
  }, [search, activeFilter]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Leads</h2>
          <p className="text-sm text-muted-foreground">
            Manage and track your {LEADS.length} leads
          </p>
        </div>
        <Button>
          <Plus className="h-4 w-4" />
          Add Lead
        </Button>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search leads..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <div className="flex gap-1">
            <button
              onClick={() => setActiveFilter("All")}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                activeFilter === "All"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              )}
            >
              All
            </button>
            {FILTERS.map((status) => (
              <button
                key={status}
                onClick={() => setActiveFilter(status)}
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                  activeFilter === status
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                )}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Name
                  </th>
                  <th className="hidden px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground md:table-cell">
                    Email
                  </th>
                  <th className="hidden px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground sm:table-cell">
                    Source
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Status
                  </th>
                  <th className="hidden px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground lg:table-cell">
                    Score
                  </th>
                  <th className="hidden px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground sm:table-cell">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((lead) => (
                  <tr
                    key={lead.id}
                    className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar size="sm">
                          <AvatarFallback>{getInitials(lead.name)}</AvatarFallback>
                        </Avatar>
                        <span className="text-sm font-medium text-foreground">{lead.name}</span>
                      </div>
                    </td>
                    <td className="hidden px-4 py-3 text-sm text-muted-foreground md:table-cell">
                      {lead.email}
                    </td>
                    <td className="hidden px-4 py-3 text-sm text-muted-foreground sm:table-cell">
                      {lead.source}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={STATUS_CONFIG[lead.status].variant}>
                        {lead.status}
                      </Badge>
                    </td>
                    <td className="hidden px-4 py-3 lg:table-cell">
                      <span className={cn("text-sm font-semibold", getScoreColor(lead.score))}>
                        {lead.score}
                      </span>
                    </td>
                    <td className="hidden px-4 py-3 text-sm text-muted-foreground sm:table-cell">
                      {lead.date}
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-4 py-12 text-center text-sm text-muted-foreground">
                      No leads found matching your criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
