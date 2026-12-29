import type { Metadata } from "next";
import { Newsreader, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.studyaniruddha.com"),
  title: {
    default: "Aniruddha Chattopadhyay — AI Systems Engineer & Neurosymbolic AI Researcher",
    template: "%s | Aniruddha Chattopadhyay",
  },
  description:
    "Senior AI Systems Engineer & Researcher (IIT Kharagpur). Architecting production agentic systems (Delta at PVX Partners, KonversAI at Mosaiq AI) and publishing research on Neurosymbolic AI, robust function calling, and verifiable LLM agents.",
  keywords: [
    "Aniruddha Chattopadhyay",
    "AI Systems Engineer",
    "Neurosymbolic AI",
    "LLM Agents",
    "RAG",
    "Metatuning",
    "SchemaShield-Lite",
    "KonversAI",
    "Delta UA Copilot",
    "IIT Kharagpur",
  ],
  authors: [{ name: "Aniruddha Chattopadhyay", url: "https://www.studyaniruddha.com" }],
  openGraph: {
    title: "Aniruddha Chattopadhyay — AI Systems Engineer & Researcher",
    description:
      "Building reliable production AI agents (Delta, KonversAI) and studying why LLM systems fail under drift, intervention, and conflicting evidence.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${jakarta.variable} ${jetbrains.variable} scroll-smooth`}
    >
      <body className="font-sans antialiased bg-paper text-ink-900 selection:bg-vermilion-100 selection:text-ink-950">
        <Navigation />
        <main className="min-h-screen pt-[68px]">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
