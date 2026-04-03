import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafbfc" },
    { media: "(prefers-color-scheme: dark)", color: "#030712" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Nexora AI | AI-Powered Platform for Content, Code & Automation",
    template: "%s | Nexora AI",
  },
  description:
    "Supercharge your workflow with 12 specialized AI tools for content creation, code generation, data analysis, and workflow automation. Start your free trial today.",
  keywords: [
    "AI platform",
    "AI tools",
    "content generation",
    "code assistant",
    "workflow automation",
    "data analysis",
    "SaaS",
    "artificial intelligence",
    "machine learning",
    "Nexora AI",
  ],
  authors: [{ name: "Nexora AI" }],
  creator: "Nexora AI",
  metadataBase: new URL("https://nexora.ai"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nexora.ai",
    siteName: "Nexora AI",
    title: "Nexora AI | AI-Powered Platform for Content, Code & Automation",
    description:
      "Supercharge your workflow with 12 specialized AI tools. Start your free trial today.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Nexora AI — AI-Powered Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexora AI | AI-Powered Platform",
    description:
      "12 specialized AI tools for content, code, data, and automation.",
    images: ["/og-image.png"],
    creator: "@nexora_ai",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`} suppressHydrationWarning>
      <body className="min-h-full bg-background text-foreground font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
