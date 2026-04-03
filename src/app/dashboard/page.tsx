import { StatCard } from "@/components/dashboard/stat-card";
import { OverviewChart } from "@/components/dashboard/overview-chart";
import { RecentLeads } from "@/components/dashboard/recent-leads";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { Users, MessageSquare, CalendarCheck, Sparkles } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Leads"
          value="1,248"
          change={12.5}
          icon={Users}
        />
        <StatCard
          label="Active Conversations"
          value="342"
          change={8.2}
          icon={MessageSquare}
        />
        <StatCard
          label="Bookings"
          value="89"
          change={-3.1}
          icon={CalendarCheck}
        />
        <StatCard
          label="AI Usage"
          value="4,721"
          change={24.8}
          icon={Sparkles}
        />
      </div>

      {/* Chart */}
      <OverviewChart />

      {/* Recent leads + Activity */}
      <div className="grid gap-6 lg:grid-cols-2">
        <RecentLeads />
        <ActivityFeed />
      </div>
    </div>
  );
}
