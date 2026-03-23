"use client";

/**
 * Section 03 — The Pipeline Demo
 * Sticky scroll chapter. As the user scrolls through 6 "chapters",
 * the left panel stays fixed showing an animated pipeline visualization.
 * Each stage lights up, the risk score drops, and copy slides in from the right.
 */

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "motion/react";
import { cn } from "@/lib/utils";
import {
  ScanSearch, Wrench, Lock, FileCode2,
  FlaskConical, PackageCheck, CheckCircle2,
} from "lucide-react";

const STAGES = [
  {
    id: "analyze",
    icon: ScanSearch,
    label: "Analyze",
    color: "#FF4B4B",
    description: "Every dependency. Every secret exposure. Every open port. We map the entire attack surface before touching a line.",
    detail: "247 checks across OWASP Top 10, SAST, SCA, and secrets detection.",
    riskStart: 87,
    riskEnd: 87,
  },
  {
    id: "heal",
    icon: Wrench,
    label: "Heal",
    color: "#FF9340",
    description: "We don't just flag issues. We fix them. Dependency pinning, env var sanitization, injection point closure — automatically.",
    detail: "Avg. 34 auto-remediations per app. Zero PRs required.",
    riskStart: 87,
    riskEnd: 61,
  },
  {
    id: "lock",
    icon: Lock,
    label: "Lock",
    color: "#FFD700",
    description: "Zero-trust by default. Auth enforcement, network isolation, secrets vault injection, and least-privilege runtime policies.",
    detail: "SSO, RBAC, and audit logging wired in before the first deploy.",
    riskStart: 61,
    riskEnd: 34,
  },
  {
    id: "generate",
    icon: FileCode2,
    label: "Generate",
    color: "#00D4AA",
    description: "A hardened Dockerfile, pinned dependencies, and a reproducible build manifest — generated from your original code.",
    detail: "Provenance chain signed. SBOM included. Reproducible builds enforced.",
    riskStart: 34,
    riskEnd: 20,
  },
  {
    id: "test",
    icon: FlaskConical,
    label: "Test",
    color: "#4B7BFF",
    description: "We verify the hardened build is functionally identical to what your team built. No regressions. No surprises.",
    detail: "Behavioral equivalence verified. Integration surface preserved.",
    riskStart: 20,
    riskEnd: 12,
  },
  {
    id: "export",
    icon: PackageCheck,
    label: "Export",
    color: "#C9A55A",
    description: "A signed, auditable bundle lands in your IT admin's review queue — with a one-page risk report and an approve/reject button.",
    detail: "Risk score: 12/100. IT gets the gate. You ship faster.",
    riskStart: 12,
    riskEnd: 12,
  },
];

function RiskGauge({ score }: { score: number }) {
  const pct = score / 100;
  const circumference = 2 * Math.PI * 42;
  const offset = circumference * (1 - pct);
  const color = score > 60 ? "#FF4B4B" : score > 30 ? "#FF9340" : score > 15 ? "#FFD700" : "#00D4AA";

  return (
    <div className="relative flex flex-col items-center">
      <svg width="100" height="100" viewBox="0 0 100 100" className="-rotate-90">
        {/* Track */}
        <circle cx="50" cy="50" r="42" fill="none" strokeWidth="6" stroke="rgba(255,255,255,0.06)" />
        {/* Progress */}
        <motion.circle
          cx="50" cy="50" r="42"
          fill="none"
          strokeWidth="6"
          stroke={color}
          strokeLinecap="round"
          strokeDasharray={circumference}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          style={{ filter: `drop-shadow(0 0 6px ${color})` }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          key={score}
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="font-mono font-medium text-2xl"
          style={{ color }}
        >
          {score}
        </motion.span>
        <span className="text-[10px] text-muted-foreground/60 font-mono mt-0.5">risk</span>
      </div>
    </div>
  );
}

function PipelineVisual({ activeStage }: { activeStage: number }) {
  return (
    <div className="w-full space-y-2">
      {STAGES.map((stage, i) => {
        const Icon = stage.icon;
        const state = i < activeStage ? "done" : i === activeStage ? "active" : "pending";
        return (
          <motion.div
            key={stage.id}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-500",
              state === "active"  && "border-teal/30 bg-teal/5",
              state === "done"    && "border-white/5 bg-white/[0.02] opacity-60",
              state === "pending" && "border-white/5 bg-transparent opacity-30",
            )}
          >
            <div
              className={cn(
                "flex-shrink-0 p-1.5 rounded-lg transition-all duration-500",
                state === "active"  && "bg-teal/15",
                state === "done"    && "bg-white/5",
                state === "pending" && "bg-transparent",
              )}
            >
              {state === "done" ? (
                <CheckCircle2 className="w-4 h-4" style={{ color: stage.color, opacity: 0.6 }} />
              ) : (
                <Icon
                  className="w-4 h-4"
                  style={{ color: state === "active" ? stage.color : "currentColor" }}
                />
              )}
            </div>
            <span
              className={cn(
                "text-sm font-mono font-medium transition-colors duration-300",
                state === "active"  && "text-foreground",
                state === "done"    && "text-muted-foreground",
                state === "pending" && "text-muted-foreground/40",
              )}
            >
              {stage.label}
            </span>
            {state === "active" && (
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                className="ml-auto h-0.5 max-w-[60px] bg-teal/40 rounded-full"
              />
            )}
            {state === "done" && (
              <span className="ml-auto text-[10px] font-mono text-muted-foreground/40">done</span>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}

export default function PipelineDemo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Map scroll progress to stage index
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (v) => {
      // 6 stages across the scroll range
      const idx = Math.min(Math.floor(v * 6), 5);
      setActiveStage(idx);
    });
    return unsubscribe;
  }, [scrollYProgress]);

  const stage = STAGES[activeStage];
  const riskScore = Math.round(
    stage.riskStart + (stage.riskEnd - stage.riskStart)
  );

  return (
    <section
      id="how-it-works"
      ref={containerRef}
      className="relative"
      style={{ height: `${6 * 100}vh` }}
    >
      {/* Section label (above sticky) */}
      <div className="sticky top-0 h-0 overflow-visible z-0">
        {/* intentionally empty — height anchor */}
      </div>

      {/* Sticky panel */}
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        <div className="w-full max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">

          {/* LEFT: Pipeline visualization */}
          <div className="order-2 lg:order-1">
            {/* Section header */}
            <div className="mb-8">
              <p className="text-xs font-mono text-teal uppercase tracking-widest mb-2">
                The pipeline
              </p>
              <h2 className="font-display text-4xl lg:text-5xl font-semibold tracking-tight text-balance"
                  style={{ fontVariationSettings: "'opsz' 72, 'wght' 600" }}>
                Six stages.
                <br />
                <span className="gradient-text-teal">Zero guesswork.</span>
              </h2>
            </div>

            {/* Risk gauge + pipeline */}
            <div className="glass rounded-2xl p-5 border border-border/50 space-y-5">
              <div className="flex items-center justify-between pb-4 border-b border-border/50">
                <div>
                  <p className="text-xs text-muted-foreground font-mono mb-1">Risk score</p>
                  <p className="text-xs text-muted-foreground/50 font-mono">
                    {activeStage === 0 ? "Before hardening" : activeStage === 5 ? "Hardened & signed" : "In progress..."}
                  </p>
                </div>
                <RiskGauge score={riskScore} />
              </div>
              <PipelineVisual activeStage={activeStage} />
            </div>
          </div>

          {/* RIGHT: Stage detail */}
          <div className="order-1 lg:order-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={stage.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
                className="space-y-6"
              >
                {/* Stage badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-mono"
                     style={{ borderColor: `${stage.color}30`, color: stage.color, backgroundColor: `${stage.color}10` }}>
                  <span className="font-semibold">
                    {String(activeStage + 1).padStart(2, "0")}
                  </span>
                  /06 — {stage.label}
                </div>

                {/* Main copy */}
                <div className="space-y-3">
                  <p className="text-2xl lg:text-3xl font-display font-semibold leading-snug text-foreground text-balance"
                     style={{ fontVariationSettings: "'opsz' 36, 'wght' 600" }}>
                    {stage.description}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {stage.detail}
                  </p>
                </div>

                {/* Progress dots */}
                <div className="flex items-center gap-2 pt-2">
                  {STAGES.map((_, i) => (
                    <div
                      key={i}
                      className={cn(
                        "h-1 rounded-full transition-all duration-500",
                        i === activeStage ? "w-8 bg-teal" : i < activeStage ? "w-4 bg-teal/30" : "w-2 bg-white/10"
                      )}
                    />
                  ))}
                </div>

                {/* Scroll hint */}
                <p className="text-xs text-muted-foreground/40 font-mono">
                  scroll to walk through the pipeline ↓
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
