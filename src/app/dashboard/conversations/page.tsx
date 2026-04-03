"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Search, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

type ConversationStatus = "active" | "resolved" | "waiting";

interface Conversation {
  id: string;
  userName: string;
  initials: string;
  preview: string;
  timestamp: string;
  status: ConversationStatus;
  messageCount: number;
}

const STATUS_CONFIG: Record<ConversationStatus, { label: string; variant: "default" | "success" | "warning" }> = {
  active: { label: "Active", variant: "default" },
  resolved: { label: "Resolved", variant: "success" },
  waiting: { label: "Waiting", variant: "warning" },
};

const CONVERSATIONS: Conversation[] = [
  {
    id: "conv-1",
    userName: "Sarah Mitchell",
    initials: "SM",
    preview: "Can you help me generate a product description for our new SaaS launch? I need it optimized for SEO...",
    timestamp: "2 min ago",
    status: "active",
    messageCount: 12,
  },
  {
    id: "conv-2",
    userName: "James Cooper",
    initials: "JC",
    preview: "The code assistant found a critical bug in our authentication flow. Here are the suggested fixes...",
    timestamp: "15 min ago",
    status: "active",
    messageCount: 8,
  },
  {
    id: "conv-3",
    userName: "Aisha Patel",
    initials: "AP",
    preview: "Thanks! The email sequence you drafted looks perfect. I will start the campaign on Monday.",
    timestamp: "1 hour ago",
    status: "resolved",
    messageCount: 6,
  },
  {
    id: "conv-4",
    userName: "Marcus Johnson",
    initials: "MJ",
    preview: "I uploaded the Q1 sales data. Can you create a trend analysis with projections for Q2?",
    timestamp: "3 hours ago",
    status: "waiting",
    messageCount: 4,
  },
  {
    id: "conv-5",
    userName: "Elena Rodriguez",
    initials: "ER",
    preview: "The image generator created exactly what I needed for the hero section. Can we try a darker variant?",
    timestamp: "5 hours ago",
    status: "active",
    messageCount: 15,
  },
  {
    id: "conv-6",
    userName: "David Kim",
    initials: "DK",
    preview: "SEO audit is complete. Top recommendations: fix meta descriptions on 12 pages, add schema markup...",
    timestamp: "Yesterday",
    status: "resolved",
    messageCount: 9,
  },
  {
    id: "conv-7",
    userName: "Laura Bennett",
    initials: "LB",
    preview: "Can you build an n8n workflow that sends a Slack notification whenever a new lead is captured?",
    timestamp: "Yesterday",
    status: "waiting",
    messageCount: 3,
  },
  {
    id: "conv-8",
    userName: "Tomás Herrera",
    initials: "TH",
    preview: "The automated report looks great. One question: can we add a comparison with last month's data?",
    timestamp: "2 days ago",
    status: "resolved",
    messageCount: 7,
  },
];

function ConversationItem({ conversation }: { conversation: Conversation }) {
  const statusConfig = STATUS_CONFIG[conversation.status];

  return (
    <div className="flex items-start gap-4 rounded-lg border border-border p-4 transition-colors hover:bg-muted/50 cursor-pointer">
      <Avatar>
        <AvatarFallback>{conversation.initials}</AvatarFallback>
      </Avatar>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <p className="font-medium truncate">{conversation.userName}</p>
          <span className="text-xs text-muted-foreground whitespace-nowrap">{conversation.timestamp}</span>
        </div>
        <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{conversation.preview}</p>
        <div className="mt-2 flex items-center gap-3">
          <Badge variant={statusConfig.variant}>{statusConfig.label}</Badge>
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <MessageSquare className="h-3 w-3" />
            {conversation.messageCount} messages
          </span>
        </div>
      </div>
    </div>
  );
}

export default function ConversationsPage() {
  const [search, setSearch] = useState("");

  const filtered = CONVERSATIONS.filter(
    (c) =>
      c.userName.toLowerCase().includes(search.toLowerCase()) ||
      c.preview.toLowerCase().includes(search.toLowerCase())
  );

  const activeCount = CONVERSATIONS.filter((c) => c.status === "active").length;
  const waitingCount = CONVERSATIONS.filter((c) => c.status === "waiting").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Conversations</h1>
        <p className="text-muted-foreground">
          {activeCount} active, {waitingCount} waiting for response
        </p>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search conversations..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Recent Conversations</CardTitle>
        </CardHeader>
        <CardContent>
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-muted-foreground">
              No conversations match your search.
            </div>
          ) : (
            <div className="space-y-2">
              {filtered.map((conversation) => (
                <ConversationItem key={conversation.id} conversation={conversation} />
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
