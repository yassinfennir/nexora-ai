import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Log In | Nexora AI",
  description:
    "Sign in to your Nexora AI account. Access your AI chatbot, lead management, analytics, and automation tools.",
  openGraph: {
    title: "Log In | Nexora AI",
    description: "Sign in to your Nexora AI dashboard.",
  },
};

export default function LoginPage() {
  return <LoginForm />;
}
