import type { Metadata } from "next";
import { SignupForm } from "@/components/auth/signup-form";

export const metadata: Metadata = {
  title: "Create Account | Nexora AI",
  description:
    "Create your free Nexora AI account. Start automating customer conversations, capturing leads, and growing your business with AI-powered tools.",
  openGraph: {
    title: "Create Account | Nexora AI",
    description:
      "Start your free trial and automate your business with Nexora AI.",
  },
};

export default function SignupPage() {
  return <SignupForm />;
}
