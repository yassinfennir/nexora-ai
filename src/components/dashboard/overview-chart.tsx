"use client";

import * as React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const CHART_DATA = [
  { date: "Mar 1", leads: 12 },
  { date: "Mar 3", leads: 18 },
  { date: "Mar 5", leads: 15 },
  { date: "Mar 7", leads: 22 },
  { date: "Mar 9", leads: 28 },
  { date: "Mar 11", leads: 24 },
  { date: "Mar 13", leads: 32 },
  { date: "Mar 15", leads: 27 },
  { date: "Mar 17", leads: 35 },
  { date: "Mar 19", leads: 30 },
  { date: "Mar 21", leads: 38 },
  { date: "Mar 23", leads: 42 },
  { date: "Mar 25", leads: 36 },
  { date: "Mar 27", leads: 45 },
  { date: "Mar 29", leads: 48 },
  { date: "Mar 31", leads: 52 },
];

export function OverviewChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base font-semibold">Leads Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={CHART_DATA}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--border)"
                vertical={false}
              />
              <XAxis
                dataKey="date"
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
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                }}
                labelStyle={{ color: "var(--foreground)", fontWeight: 600 }}
                itemStyle={{ color: "var(--primary)" }}
              />
              <Line
                type="monotone"
                dataKey="leads"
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
  );
}
