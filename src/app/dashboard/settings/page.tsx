"use client";

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Save } from "lucide-react";
import { cn } from "@/lib/utils";

const INDUSTRIES = [
  "Restaurant",
  "Retail",
  "Healthcare",
  "Real Estate",
  "Technology",
  "Fitness",
  "Consulting",
  "Other",
];

const AI_TONES = ["Professional", "Friendly", "Casual", "Formal"];
const AI_LANGUAGES = ["English", "Finnish", "Spanish", "German", "Arabic"];

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors",
        checked ? "bg-primary" : "bg-muted"
      )}
    >
      <span
        className={cn(
          "pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-sm ring-0 transition-transform",
          checked ? "translate-x-5" : "translate-x-0"
        )}
      />
    </button>
  );
}

export default function SettingsPage() {
  const [profile, setProfile] = React.useState({
    name: "Yassin El Fennir",
    email: "yassin@elfennir.com",
    phone: "+358 46 6109064",
    website: "elfennir.com",
    industry: "Technology",
  });

  const [notifications, setNotifications] = React.useState({
    newLeads: true,
    aiReplies: true,
    bookings: true,
    weeklyReport: true,
    marketing: false,
  });

  const [aiPrefs, setAiPrefs] = React.useState({
    tone: "Professional",
    language: "English",
  });

  const [saved, setSaved] = React.useState(false);

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Settings</h2>
        <p className="text-sm text-muted-foreground">
          Manage your business profile and preferences
        </p>
      </div>

      {/* Business profile */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Business Profile</CardTitle>
          <CardDescription>Your business information visible to customers</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium">Business Name</label>
              <Input
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <Input
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Phone</label>
              <Input
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Website</label>
              <Input
                value={profile.website}
                onChange={(e) => setProfile({ ...profile, website: e.target.value })}
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Industry</label>
            <div className="flex flex-wrap gap-2">
              {INDUSTRIES.map((ind) => (
                <button
                  key={ind}
                  onClick={() => setProfile({ ...profile, industry: ind })}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
                    profile.industry === ind
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  )}
                >
                  {ind}
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Notification Preferences</CardTitle>
          <CardDescription>Choose what notifications you receive</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            { key: "newLeads" as const, label: "New Lead Alerts", desc: "Get notified when a new lead is captured" },
            { key: "aiReplies" as const, label: "AI Reply Notifications", desc: "Notifications when AI sends auto-replies" },
            { key: "bookings" as const, label: "Booking Confirmations", desc: "Alerts for new and updated bookings" },
            { key: "weeklyReport" as const, label: "Weekly Report", desc: "Receive a weekly performance summary" },
            { key: "marketing" as const, label: "Marketing Updates", desc: "Product updates and new feature announcements" },
          ].map((item) => (
            <div key={item.key} className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
              <Toggle
                checked={notifications[item.key]}
                onChange={(v) => setNotifications({ ...notifications, [item.key]: v })}
              />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* AI Preferences */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">AI Preferences</CardTitle>
          <CardDescription>Configure how AI communicates on your behalf</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Default Tone</label>
            <div className="flex flex-wrap gap-2">
              {AI_TONES.map((t) => (
                <button
                  key={t}
                  onClick={() => setAiPrefs({ ...aiPrefs, tone: t })}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
                    aiPrefs.tone === t
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <Separator />
          <div className="space-y-2">
            <label className="text-sm font-medium">Default Language</label>
            <div className="flex flex-wrap gap-2">
              {AI_LANGUAGES.map((lang) => (
                <button
                  key={lang}
                  onClick={() => setAiPrefs({ ...aiPrefs, language: lang })}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
                    aiPrefs.language === lang
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  )}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Save */}
      <div className="flex justify-end">
        <Button onClick={handleSave}>
          <Save className="h-4 w-4" />
          {saved ? "Saved!" : "Save Changes"}
        </Button>
      </div>
    </div>
  );
}
