import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Whatshep Service | Regard AI Bot Automation",
  description:
    "Launch Whatshep Service, the AI-driven automation bot that manages WhatsApp conversations, workflows, and customer engagement effortlessly.",
  openGraph: {
    title: "Whatshep Service — Regard AI Bot Automation",
    description:
      "Transform your WhatsApp experience with autonomous AI messaging flows, smart routing, and analytics.",
    url: "https://agentic-6f85c732.vercel.app",
    siteName: "Whatshep Service",
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Whatshep Service — Regard AI Bot Automation",
    description:
      "Automate WhatsApp engagements with a responsive AI copilot tailored for modern service teams."
  },
  metadataBase: new URL("https://agentic-6f85c732.vercel.app")
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
