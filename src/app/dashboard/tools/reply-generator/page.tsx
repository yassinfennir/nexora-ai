"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, Copy, Check } from "lucide-react";

const TONES = ["Professional", "Friendly", "Casual"] as const;
type Tone = (typeof TONES)[number];

const DEMO_REPLIES: Record<Tone, string> = {
  Professional:
    "Thank you for reaching out regarding your project requirements. We appreciate your interest in our services and would be happy to discuss how we can help achieve your goals.\n\nBased on the details you've shared, I believe our AI-powered automation solutions would be an excellent fit. I'd like to schedule a brief consultation call to better understand your specific needs and provide a tailored proposal.\n\nPlease let me know your availability this week, and I'll send over a calendar invite. Looking forward to working together.",
  Friendly:
    "Hey there! Thanks so much for your message -- really excited to hear about your project!\n\nFrom what you've described, I think we can definitely help you out. Our AI tools are built exactly for businesses like yours, and I've seen some amazing results with similar setups.\n\nHow about we jump on a quick call this week? I'd love to learn more about what you're looking for and show you some cool things we can do. Just let me know what works for you!",
  Casual:
    "Hey! Got your message -- sounds like a great project.\n\nI've worked on similar stuff before and I think we'd be a solid match. Happy to chat more about it whenever you're free.\n\nJust shoot me a time that works and we'll figure it out. Talk soon!",
};

export default function ReplyGeneratorPage() {
  const [message, setMessage] = React.useState("");
  const [tone, setTone] = React.useState<Tone>("Professional");
  const [reply, setReply] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [copied, setCopied] = React.useState(false);

  function handleGenerate() {
    if (!message.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setReply(DEMO_REPLIES[tone]);
      setLoading(false);
    }, 1200);
  }

  function handleCopy() {
    navigator.clipboard.writeText(reply);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Reply Generator</h2>
        <p className="text-sm text-muted-foreground">
          Generate professional replies to customer messages instantly
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Input */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Input Message</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <textarea
              placeholder="Paste the message you received..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="flex min-h-40 w-full rounded-md border border-border bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 resize-none"
              rows={8}
            />

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Tone</label>
              <div className="flex gap-2">
                {TONES.map((t) => (
                  <button
                    key={t}
                    onClick={() => setTone(t)}
                    className={cn(
                      "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                      tone === t
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <Button
              onClick={handleGenerate}
              loading={loading}
              disabled={!message.trim()}
              className="w-full"
            >
              <Sparkles className="h-4 w-4" />
              Generate Reply
            </Button>
          </CardContent>
        </Card>

        {/* Output */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Generated Reply</CardTitle>
            {reply && (
              <Button variant="ghost" size="sm" onClick={handleCopy}>
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-600" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                {copied ? "Copied" : "Copy"}
              </Button>
            )}
          </CardHeader>
          <CardContent>
            {reply ? (
              <div className="whitespace-pre-wrap rounded-lg bg-muted p-4 text-sm leading-relaxed text-foreground">
                {reply}
              </div>
            ) : (
              <div className="flex min-h-40 items-center justify-center rounded-lg border border-dashed border-border">
                <p className="text-sm text-muted-foreground">
                  Your generated reply will appear here
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
