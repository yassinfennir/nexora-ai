"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatCard } from "@/components/dashboard/stat-card";
import { Users, MessageSquare, Target, TrendingUp } from "lucide-react";

const LEADS_DATA = [
  { month: "Oct", leads: 82 },
  { month: "Nov", leads: 105 },
  { month: "Dec", leads: 93 },
  { month: "Jan", leads: 128 },
  { month: "Feb", leads: 145 },
  { month: "Mar", leads: 172 },
];

const CONVERSATIONS_DATA = [
  { week: "W1", conversations: 45 },
  { week: "W2", conversations: 62 },
  { week: "W3", conversations: 58 },
  { week: "W4", conversations: 78 },
  { week: "W5", conversations: 85 },
  { week: "W6", conversations: 92 },
  { week: "W7", conversations: 88 },
  { week: "W8", conversations: 105 },
];

interface Source {
  name: string;
  leads: number;
  conversion: number;
}

const TOP_SOURCES: Source[] = [
  { name: "Website", leads: 428, conversion: 12.4 },
  { name: "Google Ads", leads: 312, conversion: 8.7 },
  { name: "LinkedIn", leads: 198, conversion: 15.2 },
  { name: "Referral", leads: 156, conversion: 22.8 },
  { name: "Instagram", leads: 89, conversion: 6.3 },
  { name: "Cold Email", leads: 65, conversion: 4.1 },
];

const DATE_RANGES = ["7d", "30d", "90d", "12m"] as const;

export default function AnalyticsPage() {
  const [range, setRange] = React.useState<(typeof DATE_RANGES)[number]>("30d");

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Analytics</h2>
          <p className="text-sm text-muted-foreground">
            Track your business performance and growth
          </p>
        </div>
        <div className="flex gap-1 rounded-lg bg-secondary p-1">
          {DATE_RANGES.map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={cn(
                "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                range === r
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Leads" value="1,248" change={12.5} icon={Users} />
        <StatCard label="Conversations" value="3,842" change={8.2} icon={MessageSquare} />
        <StatCard label="Conversion Rate" value="14.2%" change={3.7} icon={Target} />
        <StatCard label="Revenue Impact" value="$24,800" change={18.4} icon={TrendingUp} />
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Leads bar chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Leads by Month</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={LEADS_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
                    tickLine={false}
                    axisLine={false}
                    width={32}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                      fontSize: "13px",
                    }}
                  />
                  <Bar
                    dataKey="leads"
                    fill="var(--primary)"
                    radius={[4, 4, 0, 0]}
                    maxBarSize={40}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Conversations line chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Conversations by Week</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={CONVERSATIONS_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                  <XAxis
                    dataKey="week"
                    tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
                    tickLine={false}
                    axisLine={false}
                    width={32}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                      fontSize: "13px",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="conversations"
                    stroke="var(--primary)"
                    strokeWidth={2.5}
                    dot={false}
                    activeDot={{ r: 5, strokeWidth: 0, fill: "var(--primary)" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top sources */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Top Lead Sources</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Source
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Leads
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Conversion
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Share
                  </th>
                </tr>
              </thead>
              <tbody>
                {TOP_SOURCES.map((source) => {
                  const totalLeads = TOP_SOURCES.reduce((sum, s) => sum + s.leads, 0);
                  const share = Math.round((source.leads / totalLeads) * 100);
                  return (
                    <tr
                      key={source.name}
                      className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors"
                    >
                      <td className="px-4 py-3 text-sm font-medium text-foreground">
                        {source.name}
                      </td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">
                        {source.leads.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-sm">
                        <span
                          className={cn(
                            "font-medium",
                            source.conversion >= 10
                              ? "text-emerald-600"
                              : "text-muted-foreground"
                          )}
                        >
                          {source.conversion}%
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-24 overflow-hidden rounded-full bg-secondary">
                            <div
                              className="h-full rounded-full bg-primary"
                              style={{ width: `${share}%` }}
                            />
                          </div>
                          <span className="text-xs text-muted-foreground">{share}%</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
