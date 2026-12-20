"use client";

import { Bot, GitBranch, Target, Workflow } from "lucide-react";
import { ServiceCarousel, type Service } from "@/components/ui/services-card";

/*
 * Cover illustrations are SVGs in /public/services/. If a file is missing the card
 * falls back to its gradient, so the page never shows a broken image.
 */
const services: Service[] = [
  {
    title: "GoHighLevel Expert",
    description: "GHL setup, CRM automation, pipelines, funnels and workflows that follow up on every lead.",
    icon: Workflow,
    gradient: "from-amber-900/50 to-amber-800/30",
    image: "/services/gohighlevel-expert.svg",
  },
  {
    title: "n8n Workflow Automation",
    description: "n8n workflows that connect your CRM, databases, APIs and AI models without manual work.",
    icon: GitBranch,
    gradient: "from-orange-900/50 to-orange-800/30",
    image: "/services/n8n-automation.svg",
  },
  {
    title: "AI Automation & Chatbots",
    description: "AI assistants and content pipelines for support, sales and social, wired into your CRM.",
    icon: Bot,
    gradient: "from-yellow-900/50 to-yellow-800/30",
    image: "/services/ai-automation.svg",
  },
  {
    title: "Lead Generation Automation",
    description: "From ad click to first reply: capture, qualify, route and follow up instantly.",
    icon: Target,
    gradient: "from-stone-700/60 to-stone-800/40",
    image: "/services/lead-generation.svg",
  },
];

export default function ServicesShowcase() {
  return <ServiceCarousel services={services} />;
}
