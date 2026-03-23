"use client";

import { motion } from "motion/react";
import {
  ShieldCheck, Zap, GitBranch, Eye, Lock, Layers,
  Terminal, Globe,
} from "lucide-react";
import { cn } from "@/lib/utils";

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "CIS Benchmark ready",
    desc: "Level 1 and Level 2 profiles for Ubuntu, RHEL, Debian, Alpine, and Amazon Linux out of the box.",
    accent: "neon",
    large: true,
  },
  {
    icon: Zap,
    title: "One-command setup",
    desc: "A single curl pipeline detects your OS, selects the right profile, and applies hardening in under 60 seconds.",
    accent: "cyber",
  },
  {
    icon: GitBranch,
    title: "CI/CD native",
    desc: "GitHub Action, GitLab CI job, and Ansible role — drop it into your existing pipeline without workflow changes.",
    accent: "neon",
  },
  {
    icon: Eye,
    title: "Drift detection",
    desc: "Continuous monitoring flags configuration drift before it becomes a vulnerability. Alerting via PagerDuty, Slack, and webhooks.",
    accent: "cyber",
    large: true,
  },
  {
    icon: Lock,
    title: "Zero-trust defaults",
    desc: "Disable unnecessary services, enforce SSH hardening, and apply least-privilege kernel parameters automatically.",
    accent: "neon",
  },
  {
    icon: Layers,
    title: "Container & Kubernetes",
    desc: "Dockerfile hardening, seccomp profiles, Pod Security Standards enforcement, and runtime policies.",
    accent: "cyber",
  },
  {
    icon: Terminal,
    title: "Dry-run mode",
    desc: "Preview every change before it's applied. Output diffs in JSON or human-readable format for audit trails.",
    accent: "neon",
  },
  {
    icon: Globe,
    title: "Multi-cloud",
    desc: "Works on AWS, GCP, Azure, Hetzner, bare metal. Adapts controls to cloud-managed services automatically.",
    accent: "cyber",
  },
];

const accent = {
  neon:  { icon: "text-neon",  border: "border-neon/20",  bg: "bg-neon/8",  glow: "group-hover:glow-neon" },
  cyber: { icon: "text-cyber", border: "border-cyber/20", bg: "bg-cyber/8", glow: "group-hover:glow-cyber" },
};

function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof FEATURES)[0];
  index: number;
}) {
  const a = accent[feature.accent as keyof typeof accent];
  const Icon = feature.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      className={cn(
        "group relative p-6 rounded-2xl glass border transition-all duration-300",
        "hover:border-neon/20 hover:bg-white/[0.03]",
        feature.large ? "md:col-span-2" : ""
      )}
    >
      <div
        className={cn(
          "inline-flex p-2.5 rounded-xl mb-4 border transition-all duration-300",
          a.bg, a.border, a.glow
        )}
      >
        <Icon className={cn("w-5 h-5", a.icon)} strokeWidth={1.5} />
      </div>
      <h3 className="font-heading text-lg font-semibold mb-2">{feature.title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>

      {/* Hover beam */}
      <div className="absolute inset-x-0 bottom-0 h-px overflow-hidden rounded-b-2xl">
        <div className={cn("h-full w-1/3 opacity-0 group-hover:opacity-100 transition-opacity", a.bg, "animate-beam")} />
      </div>
    </motion.div>
  );
}

export default function Features() {
  return (
    <section id="features" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-mono text-neon uppercase tracking-widest mb-3">Features</p>
          <h2 className="font-heading text-4xl lg:text-5xl font-semibold tracking-tight mb-4">
            Everything you need to ship secure infra
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A complete hardening toolkit — from initial server setup to continuous compliance monitoring.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((f, i) => (
            <FeatureCard key={f.title} feature={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
