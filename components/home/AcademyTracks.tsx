"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { BarChart3, Bot, Check, Cloud, Code2, GraduationCap } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Track = {
  id: string;
  label: string;
  icon: LucideIcon;
  tint: string;
  title: string;
  summary: string;
  topics: string[];
  certs: string[];
};

const tracks: Track[] = [
  {
    id: "cloud",
    label: "Cloud",
    icon: Cloud,
    tint: "bg-nook-cyan-soft text-nook-cyan",
    title: "Become a cloud professional",
    summary:
      "Learn to deploy, secure and run applications in the cloud with guided labs on real Azure and AWS environments.",
    topics: ["Cloud fundamentals and architecture", "Deploying apps with App Service, Functions and containers", "Identity, security and cost management", "Infrastructure as Code and CI/CD"],
    certs: ["AZ-900", "AZ-104", "AZ-204", "AWS Cloud Practitioner"],
  },
  {
    id: "ai",
    label: "AI & Copilot",
    icon: Bot,
    tint: "bg-nook-pink-soft text-nook-pink",
    title: "Work smarter with AI",
    summary:
      "Practical AI skills for developers and professionals, from using GitHub Copilot every day to building apps with Azure OpenAI.",
    topics: ["AI and machine learning fundamentals", "GitHub Copilot for faster, better code", "Prompt engineering and responsible AI", "Building AI-powered apps and agents"],
    certs: ["AI-900", "GitHub Copilot (GH-300)", "AI-102"],
  },
  {
    id: "data",
    label: "Data",
    icon: BarChart3,
    tint: "bg-nook-yellow-soft text-nook-yellow-dark",
    title: "Turn data into decisions",
    summary:
      "Build the full analytics workflow: cleaning data with SQL and Python, building pipelines, and presenting insights in dashboards.",
    topics: ["SQL and Python for data", "ETL pipelines with Azure Data Factory and Databricks", "Data modeling and warehousing", "Power BI dashboards and storytelling"],
    certs: ["PL-300", "DP-900", "DP-700"],
  },
  {
    id: "software",
    label: "Software Dev",
    icon: Code2,
    tint: "bg-nook-cyan-soft text-nook-cyan",
    title: "Build real software",
    summary:
      "Go from fundamentals to shipping full projects: web front ends, APIs, mobile apps and deployment, with code reviews along the way.",
    topics: ["HTML, CSS, JavaScript and React", "Backend APIs with .NET and Node.js", "Mobile apps with React Native", "Git, testing and deployment"],
    certs: ["Portfolio projects", "GitHub profile", "Capstone app"],
  },
  {
    id: "career",
    label: "Tutoring & Careers",
    icon: GraduationCap,
    tint: "bg-nook-pink-soft text-nook-pink",
    title: "Get support and get hired",
    summary:
      "One-on-one help for students and career changers, plus the interview and job-search preparation to land your first tech role.",
    topics: ["1-on-1 tutoring for CS coursework", "Mock technical interviews", "Resume, LinkedIn and portfolio reviews", "Job search strategy for the Canadian market"],
    certs: ["Flexible scheduling", "Online or in Toronto"],
  },
];

export function AcademyTracks({ academyUrl, contactUrl }: { academyUrl: string; contactUrl: string }) {
  const [active, setActive] = useState(tracks[0].id);
  const track = tracks.find((t) => t.id === active) ?? tracks[0];
  const Icon = track.icon;

  return (
    <div>
      <div role="tablist" aria-label="Academy tracks" className="mb-8 flex flex-wrap gap-2">
        {tracks.map((t) => {
          const selected = t.id === active;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(t.id)}
              className={`relative rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                selected ? "text-primary-foreground" : "text-foreground/75 hover:text-foreground"
              }`}
            >
              {selected && (
                <motion.span
                  layoutId="track-pill"
                  className="absolute inset-0 rounded-full bg-primary"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{t.label}</span>
            </button>
          );
        })}
      </div>

      <div className="relative min-h-[420px] rounded-2xl border border-border bg-background p-6 md:p-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={track.id}
            role="tabpanel"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-10 lg:grid-cols-[1.1fr_1fr]"
          >
            <div>
              <span className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${track.tint}`}>
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mb-3 text-2xl font-bold tracking-tight md:text-3xl">{track.title}</h3>
              <p className="mb-6 text-muted-foreground leading-relaxed">{track.summary}</p>
              <div className="mb-8 flex flex-wrap gap-2">
                {track.certs.map((cert) => (
                  <span key={cert} className="rounded-md border border-border bg-card px-3 py-1 text-xs font-medium">
                    {cert}
                  </span>
                ))}
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button asChild>
                  <a href={academyUrl} target="_blank" rel="noopener noreferrer">Apply now</a>
                </Button>
                <Button asChild variant="outline">
                  <a href={contactUrl} target="_blank" rel="noopener noreferrer">Ask a question</a>
                </Button>
              </div>
            </div>
            <ul className="space-y-3">
              {track.topics.map((topic, i) => (
                <motion.li
                  key={topic}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.35 }}
                  className="flex gap-3 rounded-xl border border-border bg-card p-4"
                >
                  <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand" />
                  <span>{topic}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
