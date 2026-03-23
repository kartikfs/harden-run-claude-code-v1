"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

/* ─── Mock review queue data ─────────────────────────────────── */
const QUEUE = [
  {
    id:      "aria",
    name:    "Aria — HR Assistant",
    author:  "Jane Chen · uploaded 2h ago",
    risk:    87,
    status:  "pending" as const,
    issues:  ["No authentication", "Salary data exposed", "Shell injection"],
  },
  {
    id:      "expense",
    name:    "Expense Tracker",
    author:  "Marcus Rivera · hardened by harden.run",
    risk:    0,
    status:  "ready" as const,
    issues:  [],
  },
  {
    id:      "bot",
    name:    "Meeting Scheduler",
    author:  "Priya Nair · approved 2 days ago",
    risk:    0,
    status:  "approved" as const,
    issues:  [],
  },
];

const RISK_COLOR = (r: number) =>
  r > 60 ? "#F23B3B" : r > 20 ? "#F5A623" : "#00C9A7";

/* ─── IT Dashboard mockup ────────────────────────────────────── */
function ITDashboard() {
  const [approvedId, setApprovedId] = useState<string | null>(null);

  return (
    <div
      className="w-full h-full rounded-2xl overflow-hidden border border-border/60 flex flex-col"
      style={{ background: "#0D0F14" }}
    >
      {/* Browser chrome */}
      <div
        className="flex items-center gap-2 px-3 py-2 border-b border-white/[0.05] shrink-0"
        style={{ background: "#0A0B0F" }}
      >
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#FF5F57" }} />
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#FEBC2E" }} />
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#28C840" }} />
        </div>
        <div
          className="flex-1 mx-2 px-2.5 py-1 rounded text-[10px] font-mono"
          style={{ background: "rgba(255,255,255,0.04)", color: "#5E6577" }}
        >
          app.harden.run/review
        </div>
      </div>

      {/* Dashboard header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.04] shrink-0">
        <div>
          <p className="font-semibold text-sm">Review queue</p>
          <p className="text-[10px] text-muted-foreground/50 font-mono mt-0.5">
            {QUEUE.filter(a => a.status !== "approved").length} apps pending · 1 approved
          </p>
        </div>
        <div
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[10px] font-mono"
          style={{ background: "rgba(61,126,255,0.08)", color: "#3D7EFF", border: "1px solid rgba(61,126,255,0.2)" }}
        >
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#3D7EFF" }} />
          IT Admin
        </div>
      </div>

      {/* App rows */}
      <div className="flex-1 overflow-auto divide-y divide-white/[0.04]">
        {QUEUE.map((app) => {
          const isApproved = app.status === "approved" || approvedId === app.id;
          const isReady    = app.status === "ready";
          const isPending  = app.status === "pending";
          const rc         = RISK_COLOR(app.risk);

          return (
            <div key={app.id} className="px-4 py-3">
              <div className="flex items-start justify-between gap-3">
                {/* App info */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                    <p className="font-semibold text-sm text-foreground/85 truncate">{app.name}</p>
                    {isApproved && (
                      <motion.span
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-[9px] font-mono px-1.5 py-0.5 rounded"
                        style={{ background: "rgba(0,201,167,0.1)", color: "#00C9A7", border: "1px solid rgba(0,201,167,0.25)" }}
                      >
                        ✓ Approved
                      </motion.span>
                    )}
                  </div>
                  <p className="text-[10px] text-muted-foreground/40 font-mono">{app.author}</p>

                  {/* Issues list — only for unresolved apps */}
                  {isPending && app.issues.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {app.issues.map((issue) => (
                        <span
                          key={issue}
                          className="text-[9px] font-mono px-1.5 py-0.5 rounded"
                          style={{ background: "rgba(242,59,59,0.08)", color: "#F87171", border: "1px solid rgba(242,59,59,0.15)" }}
                        >
                          {issue}
                        </span>
                      ))}
                    </div>
                  )}

                  {isReady && !isApproved && (
                    <div className="mt-1.5">
                      <span
                        className="text-[9px] font-mono px-1.5 py-0.5 rounded"
                        style={{ background: "rgba(0,201,167,0.06)", color: "#00C9A7", border: "1px solid rgba(0,201,167,0.2)" }}
                      >
                        harden.run · all issues resolved
                      </span>
                    </div>
                  )}
                </div>

                {/* Right: risk score + actions */}
                <div className="flex flex-col items-end gap-2 shrink-0">
                  {/* Risk score pill */}
                  <div
                    className="flex items-center gap-1.5 px-2 py-1 rounded-lg text-xs font-mono font-semibold"
                    style={{
                      background: `${rc}10`,
                      color: rc,
                      border: `1px solid ${rc}30`,
                    }}
                  >
                    <span className="text-[10px]">risk</span>
                    <span>{app.risk}</span>
                  </div>

                  {/* Action buttons */}
                  {isReady && !isApproved && (
                    <div className="flex gap-1.5">
                      <button
                        onClick={() => setApprovedId(app.id)}
                        className="px-2.5 py-1 rounded-lg text-[10px] font-semibold font-mono transition-all hover:opacity-90"
                        style={{ background: "#00C9A7", color: "#080A0E" }}
                      >
                        Approve
                      </button>
                      <button
                        className="px-2.5 py-1 rounded-lg text-[10px] font-mono transition-all"
                        style={{ background: "rgba(242,59,59,0.08)", color: "#F87171", border: "1px solid rgba(242,59,59,0.2)" }}
                      >
                        Reject
                      </button>
                    </div>
                  )}

                  {isPending && (
                    <span className="text-[10px] font-mono text-muted-foreground/50">
                      hardening…
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Stats bar */}
      <div
        className="flex items-center gap-4 px-4 py-2.5 border-t border-white/[0.04] shrink-0"
        style={{ background: "#0A0B0F" }}
      >
        {[
          { label: "Approved this month", value: "12" },
          { label: "Avg. review time",    value: "4 min" },
          { label: "Blocked incidents",   value: "0" },
        ].map((s) => (
          <div key={s.label} className="flex-1 text-center">
            <p className="font-mono font-bold text-sm text-teal">{s.value}</p>
            <p className="text-[9px] text-muted-foreground/30 leading-tight mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Section ────────────────────────────────────────────────── */
const BADGES = ["SOC 2 Type II", "HIPAA", "ISO 27001", "NIST 800-53", "GDPR"];

export default function ForIT() {
  return (
    <section id="for-it" className="relative py-20 sm:py-28">
      <div
        className="pointer-events-none absolute top-1/2 right-0 w-[400px] h-[400px]
                   rounded-full -translate-y-1/2 opacity-[0.04] blur-[110px]"
        style={{ background: "#3D7EFF" }}
        aria-hidden
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Copy */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
            className="order-2 lg:order-1"
          >
            <p className="font-mono text-xs text-blue-b uppercase tracking-[0.2em] mb-4">
              For IT &amp; security
            </p>
            <h2 className="font-display font-extrabold text-heading mb-6 text-balance">
              Approve everything.
              <br />
              <span className="text-muted-foreground/60">Or nothing.</span>
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8 max-w-sm">
              Every AI app your team builds flows through a risk-scored review queue.
              You set the threshold. Nothing ships without your sign-off.
            </p>
            <div className="flex flex-wrap gap-2">
              {BADGES.map((b) => (
                <span
                  key={b}
                  className="px-3 py-1.5 rounded-full border text-xs font-mono"
                  style={{
                    borderColor: "rgba(61,126,255,0.2)",
                    background:  "rgba(61,126,255,0.04)",
                    color:       "rgba(61,126,255,0.6)",
                  }}
                >
                  {b}
                </span>
              ))}
            </div>
          </motion.div>

          {/* IT Dashboard mockup */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.9, delay: 0.18, ease: [0.19, 1, 0.22, 1] }}
            className="order-1 lg:order-2"
            style={{ height: "clamp(360px, 55vw, 480px)" }}
          >
            <ITDashboard />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
