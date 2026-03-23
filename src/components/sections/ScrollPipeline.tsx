"use client";

import { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll } from "motion/react";
import { cn } from "@/lib/utils";

/* ─── Stage definitions ──────────────────────────────────────── */
interface Stage {
  tag:       string;
  headline:  string[];
  sub:       string;
  risk:      number;
  riskLabel: string;
  riskColor: string;
}

const STAGES: Stage[] = [
  {
    tag: "scanning app...",
    headline: ["4 risks", "found."],
    sub: "No login. Exposed salaries. Open network. Injection point.",
    risk: 87, riskLabel: "Critical", riskColor: "#F23B3B",
  },
  {
    tag: "healing issues...",
    headline: ["Issues", "closed."],
    sub: "Data encrypted. Secrets moved to vault. Automatically.",
    risk: 52, riskLabel: "High", riskColor: "#F5A623",
  },
  {
    tag: "hardening...",
    headline: ["Login", "required."],
    sub: "SSO enforced. Network isolated. No exceptions.",
    risk: 24, riskLabel: "Medium", riskColor: "#FFD700",
  },
  {
    tag: "building...",
    headline: ["Hardened", "build."],
    sub: "Signed, reproducible, and auditable.",
    risk: 9, riskLabel: "Low", riskColor: "#7EC8E3",
  },
  {
    tag: "verifying...",
    headline: ["Verified", "identical."],
    sub: "Every feature works exactly as you built it.",
    risk: 2, riskLabel: "Minimal", riskColor: "#00C9A7",
  },
  {
    tag: "✓ approved",
    headline: ["Risk:", "zero."],
    sub: "One click from IT. Your app is live.",
    risk: 0, riskLabel: "Secured", riskColor: "#00C9A7",
  },
];

/* ─── Risk gauge ─────────────────────────────────────────────── */
function RiskGauge({ score, color }: { score: number; color: string }) {
  const r    = 28;
  const circ = 2 * Math.PI * r;
  return (
    <div className="relative shrink-0" style={{ width: 64, height: 64 }}>
      <svg viewBox="0 0 66 66" className="w-full h-full -rotate-90">
        <circle cx="33" cy="33" r={r} fill="none" strokeWidth="4.5"
          stroke="rgba(255,255,255,0.05)" />
        <motion.circle
          cx="33" cy="33" r={r}
          fill="none" strokeWidth="4.5" stroke={color} strokeLinecap="round"
          strokeDasharray={circ}
          animate={{ strokeDashoffset: circ * (1 - score / 100) }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          style={{ filter: `drop-shadow(0 0 5px ${color}80)` }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          key={score}
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="font-mono font-semibold text-base leading-none"
          style={{ color }}
        >
          {score}
        </motion.span>
        <span className="font-mono text-[10px] text-muted-foreground/40 mt-0.5">/ 100</span>
      </div>
    </div>
  );
}

/* ─── Inline security badge ──────────────────────────────────── */
function SecBadge({
  secure,
  secureLabel,
  warnLabel,
}: {
  secure: boolean;
  secureLabel: string;
  warnLabel: string;
}) {
  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={secure ? "ok" : "warn"}
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.85 }}
        transition={{ duration: 0.2 }}
        className="text-[9px] font-mono px-1.5 py-0.5 rounded whitespace-nowrap shrink-0"
        style={
          secure
            ? { color: "#00C9A7", background: "rgba(0,201,167,0.1)", border: "1px solid rgba(0,201,167,0.2)" }
            : { color: "#F87171", background: "rgba(242,59,59,0.08)", border: "1px solid rgba(242,59,59,0.2)" }
        }
      >
        {secure ? secureLabel : warnLabel}
      </motion.span>
    </AnimatePresence>
  );
}

/* ─── App mockup ─────────────────────────────────────────────── */
function AppMockup({ stageIdx }: { stageIdx: number }) {
  const isApproved    = stageIdx === 5;
  const isHardened    = stageIdx >= 3;

  // Security controls fix at specific stages (matches original hotspot logic)
  const dataSecure    = stageIdx >= 1;   // salary encrypted
  const inputSecure   = stageIdx >= 1;   // injection fixed
  const authSecure    = stageIdx >= 2;   // SSO on
  const networkSecure = stageIdx >= 2;   // network isolated

  return (
    <div
      className="w-full h-full flex flex-col rounded-2xl overflow-hidden shadow-2xl"
      style={{ background: "#0D0F14", border: "1px solid rgba(255,255,255,0.06)" }}
    >
      {/* Browser chrome */}
      <div
        className="flex items-center gap-2 px-3 py-2 shrink-0 border-b"
        style={{ background: "#090B0F", borderColor: "rgba(255,255,255,0.04)" }}
      >
        <div className="flex gap-1.5 shrink-0">
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#FF5F57" }} />
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#FEBC2E" }} />
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#28C840" }} />
        </div>
        <div className="flex-1 mx-2 min-w-0">
          <div
            className="flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-mono"
            style={{ background: "rgba(255,255,255,0.04)", color: "#5E6577" }}
          >
            <motion.span
              animate={{ color: isHardened ? "#00C9A7" : "#F5A623" }}
              transition={{ duration: 0.4 }}
              className="shrink-0 text-[10px]"
            >
              {isHardened ? "🔒" : "⚠"}
            </motion.span>
            <span className="truncate">app.company.com/aria</span>
          </div>
        </div>
        <AnimatePresence mode="wait">
          <motion.span
            key={isHardened ? "sec" : "raw"}
            initial={{ opacity: 0, y: -3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -3 }}
            transition={{ duration: 0.2 }}
            className="shrink-0 text-[9px] font-mono px-2 py-0.5 rounded whitespace-nowrap"
            style={
              isHardened
                ? { color: "#00C9A7", border: "1px solid rgba(0,201,167,0.3)", background: "rgba(0,201,167,0.08)" }
                : { color: "#F23B3B", border: "1px solid rgba(242,59,59,0.3)", background: "rgba(242,59,59,0.06)" }
            }
          >
            {isApproved ? "✓ IT Approved" : isHardened ? "Hardened" : "Unreviewed"}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* App nav */}
      <div
        className="flex items-center justify-between px-3 py-2 shrink-0 border-b"
        style={{ background: "#0D0F14", borderColor: "rgba(255,255,255,0.04)" }}
      >
        <div className="flex items-center gap-2">
          <div
            className="w-5 h-5 rounded shrink-0 flex items-center justify-center text-[9px] font-bold"
            style={{ background: "linear-gradient(135deg, #00C9A7, #3D7EFF)", color: "#080A0E" }}
          >
            A
          </div>
          <span className="text-xs font-semibold text-foreground/80">Aria</span>
          <span className="text-[10px] text-muted-foreground/30 hidden sm:inline">· HR Intelligence</span>
        </div>
        <div className="flex items-center gap-2">
          <SecBadge secure={authSecure} secureLabel="SSO ✓" warnLabel="NO AUTH" />
          <div
            className="w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold"
            style={{ background: "#1B1F2C", color: "#A1A8B8" }}
          >
            J
          </div>
        </div>
      </div>

      {/* App body */}
      <div className="flex-1 relative overflow-hidden p-3 flex flex-col gap-2.5" style={{ background: "#0D0F14" }}>

        {/* Greeting */}
        <div>
          <p className="text-xs font-semibold text-foreground/75">Good morning, Jane</p>
          <p className="text-[10px] text-muted-foreground/40 mt-0.5">Here&apos;s your org overview for today.</p>
        </div>

        {/* Stat row — 3 cards */}
        <div className="grid grid-cols-3 gap-2">
          {/* Payroll — sensitive, encrypts at stage 1 */}
          <motion.div
            animate={{ borderColor: dataSecure ? "rgba(0,201,167,0.22)" : "rgba(242,59,59,0.4)" }}
            transition={{ duration: 0.4 }}
            className="p-2.5 rounded-xl border"
            style={{ background: "#111318" }}
          >
            <p className="text-[9px] font-mono text-muted-foreground/40 mb-1.5 uppercase tracking-wide">Payroll</p>
            <p className="text-sm font-bold font-mono leading-none text-foreground/80">
              {dataSecure ? "••••••" : "$124K"}
            </p>
            <motion.p
              animate={{ opacity: dataSecure ? 1 : 0 }}
              className="text-[9px] font-mono mt-1"
              style={{ color: "#00C9A7" }}
            >
              encrypted
            </motion.p>
          </motion.div>

          {/* Headcount */}
          <div className="p-2.5 rounded-xl border border-white/[0.05]" style={{ background: "#111318" }}>
            <p className="text-[9px] font-mono text-muted-foreground/40 mb-1.5 uppercase tracking-wide">Team</p>
            <p className="text-sm font-bold font-mono leading-none text-foreground/80">248</p>
            <p className="text-[9px] font-mono text-muted-foreground/30 mt-1">+3 this mo.</p>
          </div>

          {/* Requests */}
          <div className="p-2.5 rounded-xl border border-white/[0.05]" style={{ background: "#111318" }}>
            <p className="text-[9px] font-mono text-muted-foreground/40 mb-1.5 uppercase tracking-wide">Queue</p>
            <p className="text-sm font-bold font-mono leading-none text-foreground/80">42</p>
            <p className="text-[9px] font-mono mt-1" style={{ color: "#F5A623" }}>12 urgent</p>
          </div>
        </div>

        {/* AI input — injection risk fixed at stage 1 */}
        <motion.div
          animate={{ borderColor: inputSecure ? "rgba(0,201,167,0.18)" : "rgba(242,59,59,0.35)" }}
          transition={{ duration: 0.4 }}
          className="p-2.5 rounded-xl border"
          style={{ background: "#111318" }}
        >
          <div className="flex items-center justify-between mb-1.5">
            <p className="text-[9px] font-mono text-muted-foreground/40 uppercase tracking-wide">Ask Aria</p>
            <SecBadge
              secure={inputSecure}
              secureLabel="✓ sanitized"
              warnLabel="⚠ unsanitized"
            />
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg" style={{ background: "#0A0C10" }}>
            <span className="text-[10px] text-muted-foreground/35 flex-1 truncate">
              Show headcount plan for Q3…
            </span>
            <span className="w-px h-3 bg-teal animate-cursor shrink-0" />
          </div>
        </motion.div>

        {/* Network + activity row — network fixes at stage 2 */}
        <div className="grid grid-cols-2 gap-2">
          <motion.div
            animate={{ borderColor: networkSecure ? "rgba(0,201,167,0.18)" : "rgba(242,59,59,0.3)" }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-2 px-2.5 py-2 rounded-xl border"
            style={{ background: "#111318" }}
          >
            <motion.div
              animate={{ background: networkSecure ? "#00C9A7" : "#F23B3B" }}
              transition={{ duration: 0.4 }}
              className="w-1.5 h-1.5 rounded-full shrink-0"
            />
            <span className="text-[9px] font-mono text-muted-foreground/50 truncate">
              {networkSecure ? "Network isolated" : "Open network"}
            </span>
          </motion.div>

          <div
            className="flex items-center gap-2 px-2.5 py-2 rounded-xl border border-white/[0.05]"
            style={{ background: "#111318" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-teal/40 shrink-0" />
            <span className="text-[9px] font-mono text-muted-foreground/40 truncate">Payroll synced</span>
          </div>
        </div>

        {/* IT Approved overlay */}
        <AnimatePresence>
          {isApproved && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 flex flex-col items-center justify-center"
              style={{ background: "rgba(8,10,14,0.92)" }}
            >
              <motion.div
                initial={{ scale: 0.75, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
                className="text-center px-6"
              >
                <div
                  className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center"
                  style={{ background: "rgba(0,201,167,0.12)", border: "1px solid rgba(0,201,167,0.3)" }}
                >
                  <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7">
                    <path d="M5 13L9 17L19 7" stroke="#00C9A7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <p className="font-display font-extrabold text-2xl mb-1" style={{ color: "#00C9A7" }}>
                  IT Approved
                </p>
                <p className="text-sm font-mono text-muted-foreground/50">
                  harden.run · risk score 0
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ─── Stage headline ─────────────────────────────────────────── */
function StageHeadline({ stage, idx }: { stage: Stage; idx: number }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={idx}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -14 }}
        transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
      >
        <p className="font-mono text-sm sm:text-base text-teal uppercase tracking-[0.18em] mb-2 sm:mb-4">
          {stage.tag}
        </p>

        <div className="mb-2 sm:mb-4">
          {stage.headline.map((line, i) => (
            <h2
              key={i}
              className={cn(
                "font-display font-extrabold block leading-[1.05]",
                i === 1 ? "gradient-teal" : "text-foreground"
              )}
              style={{ fontSize: "clamp(30px, 4.5vw + 10px, 68px)" }}
            >
              {line}
            </h2>
          ))}
        </div>

        <p className="text-sm sm:text-lg text-foreground/70 leading-relaxed max-w-sm sm:max-w-md mb-3 sm:mb-0">
          {stage.sub}
        </p>

        <div className="flex items-center gap-3 sm:gap-4 mt-3 sm:mt-6">
          <RiskGauge score={stage.risk} color={stage.riskColor} />
          <div>
            <p className="text-[10px] sm:text-xs font-mono text-muted-foreground/50 mb-0.5 uppercase tracking-widest">Risk score</p>
            <p className="font-mono font-semibold text-base sm:text-xl" style={{ color: stage.riskColor }}>
              {stage.riskLabel}
            </p>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ─── Progress dots ──────────────────────────────────────────── */
function ProgressDots({ active, total }: { active: number; total: number }) {
  return (
    <div className="flex items-center gap-1.5" aria-hidden>
      {Array.from({ length: total }).map((_, i) => (
        <motion.div
          key={i}
          animate={{
            width:           i === active ? 20 : 5,
            backgroundColor: i <= active  ? "#00C9A7" : "rgba(255,255,255,0.1)",
          }}
          transition={{ duration: 0.3, ease: [0.19, 1, 0.22, 1] }}
          className="h-1 rounded-full"
        />
      ))}
    </div>
  );
}

/* ─── Main ───────────────────────────────────────────────────── */
export default function ScrollPipeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [stageIdx,   setStageIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target:  containerRef,
    offset:  ["start start", "end end"],
  });

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => {
      setStageIdx(Math.min(STAGES.length - 1, Math.floor(v * STAGES.length)));
    });
    return unsub;
  }, [scrollYProgress]);

  return (
    <section
      id="how-it-works"
      ref={containerRef}
      style={{ height: `${STAGES.length * 100}vh` }}
      aria-label="How harden.run works"
      className="relative"
    >
      {/* bg-background fixes the "white line" — prevents body dot-grid bleeding through sticky */}
      <div className="sticky top-0 h-[100svh] flex flex-col overflow-hidden bg-background">

        {/* Progress dots */}
        <div className="flex items-center justify-end px-5 sm:px-8 pt-16 sm:pt-20 pb-2 shrink-0">
          <ProgressDots active={stageIdx} total={STAGES.length} />
        </div>

        {/* Content grid — copy first on mobile, mockup second */}
        <div className="pipeline-grid flex-1 min-h-0 overflow-hidden grid lg:grid-cols-2 gap-3 sm:gap-4 lg:gap-6 px-5 sm:px-8 pb-3 sm:pb-5">

          {/* Stage copy — top on mobile, left column on desktop */}
          <div className="order-1 lg:order-1 flex items-start lg:items-center relative min-h-0 overflow-hidden">
            <span
              className="hidden lg:block absolute -right-4 font-display font-extrabold text-stage
                         text-foreground/[0.04] select-none pointer-events-none leading-none"
              aria-hidden
            >
              {String(stageIdx).padStart(2, "0")}
            </span>
            <div className="relative w-full">
              <StageHeadline stage={STAGES[stageIdx]} idx={stageIdx} />
            </div>
          </div>

          {/* App mockup — bottom on mobile, right column on desktop */}
          <div
            className="order-2 lg:order-2 min-h-0 flex flex-col"
            style={{ maxHeight: "clamp(260px, 56vh, 600px)" }}
          >
            <AppMockup stageIdx={stageIdx} />
          </div>
        </div>

        {/* Scroll nudge */}
        <div className="pb-2 sm:pb-4 flex justify-center shrink-0">
          <motion.p
            className="text-xs font-mono text-muted-foreground/40 uppercase tracking-[0.2em]"
            animate={{ opacity: stageIdx === STAGES.length - 1 ? 0 : 1 }}
          >
            scroll to continue
          </motion.p>
        </div>

        {/* Ambient risk colour */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{
            background: `radial-gradient(ellipse 50% 50% at 70% 50%,
              ${STAGES[stageIdx].riskColor}06 0%, transparent 65%)`,
          }}
          transition={{ duration: 0.8 }}
          aria-hidden
        />
      </div>
    </section>
  );
}
