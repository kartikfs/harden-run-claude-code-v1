"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "motion/react";
import { cn } from "@/lib/utils";

/* ── Code content ────────────────────────────────────────────── */
type LineKind = "vuln" | "secret" | "ok" | "removed" | "added" | "comment";

interface CodeLine {
  n:    number;
  code: string;
  kind: LineKind;
}

const BEFORE_CODE: CodeLine[] = [
  { n:  1, code: "import subprocess",                         kind: "ok"     },
  { n:  2, code: "from flask import Flask, request",          kind: "ok"     },
  { n:  3, code: "",                                          kind: "ok"     },
  { n:  4, code: 'SECRET_KEY = "prod-secret-abc123"',         kind: "secret" },
  { n:  5, code: 'DB_URL = "postgres://admin:pass@db/prod"',  kind: "secret" },
  { n:  6, code: "",                                          kind: "ok"     },
  { n:  7, code: "app = Flask(__name__)",                     kind: "ok"     },
  { n:  8, code: "",                                          kind: "ok"     },
  { n:  9, code: "@app.route('/exec', methods=['POST'])",      kind: "vuln"   },
  { n: 10, code: "def execute():",                            kind: "vuln"   },
  { n: 11, code: "  cmd = request.json['command']",           kind: "vuln"   },
  { n: 12, code: "  return subprocess.run(",                  kind: "vuln"   },
  { n: 13, code: "    cmd, shell=True)",                      kind: "vuln"   },
];

const AFTER_CODE: CodeLine[] = [
  { n:  1, code: "from flask import Flask, request",          kind: "ok"      },
  { n:  2, code: "from auth import require_sso, validate",    kind: "added"   },
  { n:  3, code: "from vault import secrets",                 kind: "added"   },
  { n:  4, code: "",                                          kind: "ok"      },
  { n:  5, code: "# Secrets injected at runtime via vault",   kind: "comment" },
  { n:  6, code: "SECRET_KEY = secrets.get('SECRET_KEY')",    kind: "added"   },
  { n:  7, code: "",                                          kind: "ok"      },
  { n:  8, code: "app = Flask(__name__)",                     kind: "ok"      },
  { n:  9, code: "",                                          kind: "ok"      },
  { n: 10, code: "@app.route('/exec', methods=['POST'])",      kind: "ok"      },
  { n: 11, code: "@require_sso  # SSO enforced",              kind: "added"   },
  { n: 12, code: "def execute():",                            kind: "ok"      },
  { n: 13, code: "  # Shell execution blocked",               kind: "comment" },
  { n: 14, code: '  return {"status": "protected"}',          kind: "added"   },
];

const KIND_STYLE: Record<LineKind, string> = {
  ok:      "text-[#8B92A5]",
  vuln:    "text-[#F23B3B] bg-[#F23B3B]/8",
  secret:  "text-[#F5A623] bg-[#F5A623]/8",
  removed: "text-[#F23B3B]/60 line-through",
  added:   "text-[#00C9A7] bg-[#00C9A7]/6",
  comment: "text-[#5E6577]",
};

/* ── Animated risk score ─────────────────────────────────────── */
function RiskScore({ from, to, run }: { from: number; to: number; run: boolean }) {
  const [val, setVal] = useState(from);

  useEffect(() => {
    if (!run) return;
    const start = performance.now();
    const duration = 2200;
    const frame = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(from + (to - from) * eased));
      if (p < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }, [run, from, to]);

  const pct   = val / 100;
  const circ  = 2 * Math.PI * 30;
  const color = val > 60 ? "#F23B3B" : val > 25 ? "#F5A623" : val > 5 ? "#FFD700" : "#00C9A7";

  return (
    <div className="flex items-center gap-3">
      <div className="relative w-16 h-16">
        <svg viewBox="0 0 70 70" className="-rotate-90 w-full h-full">
          <circle cx="35" cy="35" r="30" fill="none" strokeWidth="5" stroke="rgba(255,255,255,0.06)" />
          <motion.circle
            cx="35" cy="35" r="30"
            fill="none"
            strokeWidth="5"
            stroke={color}
            strokeLinecap="round"
            strokeDasharray={circ}
            animate={{ strokeDashoffset: circ * (1 - pct) }}
            transition={{ duration: 0.4 }}
            style={{ filter: `drop-shadow(0 0 4px ${color})` }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-mono font-medium text-sm" style={{ color }}>{val}</span>
        </div>
      </div>
      <div>
        <p className="text-xs text-muted-foreground font-mono">Risk score</p>
        <p className="text-xs font-mono" style={{ color }}>
          {val > 60 ? "Critical" : val > 25 ? "High" : val > 5 ? "Low" : "Secured"}
        </p>
      </div>
    </div>
  );
}

/* ── IDE panel ───────────────────────────────────────────────── */
function IDEPanel({
  title,
  badge,
  badgeColor,
  lines,
  animate: doAnimate,
  delay = 0,
}: {
  title:       string;
  badge:       string;
  badgeColor:  string;
  lines:       CodeLine[];
  animate:     boolean;
  delay?:      number;
}) {
  return (
    <div className="rounded-xl border border-border/60 overflow-hidden flex flex-col">
      {/* Title bar */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-border/50 bg-[#0C0E14]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
          <span className="text-xs text-muted-foreground font-mono ml-2">{title}</span>
        </div>
        <span
          className="text-[10px] font-mono px-2 py-0.5 rounded border"
          style={{ color: badgeColor, borderColor: `${badgeColor}40`, background: `${badgeColor}10` }}
        >
          {badge}
        </span>
      </div>

      {/* Code body */}
      <div className="bg-[#080A0E] px-0 py-3 flex-1 overflow-hidden">
        {lines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: doAnimate ? -6 : 0 }}
            animate={doAnimate ? { opacity: 1, x: 0 } : { opacity: 1 }}
            transition={{ duration: 0.2, delay: delay + i * 0.04 }}
            className={cn(
              "flex items-start gap-0 text-xs font-mono leading-5 px-4",
              KIND_STYLE[line.kind]
            )}
          >
            <span className="w-7 flex-shrink-0 text-[#2E3343] select-none text-right mr-4">
              {line.n}
            </span>
            <span className={cn("flex-1 px-1 rounded-sm", line.kind !== "ok" && line.kind !== "comment" ? "py-0.5" : "")}>
              {line.code || "\u00a0"}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ── Diff summary ────────────────────────────────────────────── */
const DIFFS = [
  { label: "Hardcoded secrets removed",  value: "2",  color: "#00C9A7" },
  { label: "Shell execution blocked",    value: "1",  color: "#00C9A7" },
  { label: "SSO enforcement added",      value: "1",  color: "#00C9A7" },
  { label: "Vault integration injected", value: "1",  color: "#00C9A7" },
];

/* ── Main section ────────────────────────────────────────────── */
export default function CodeTransform() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="how-it-works" ref={ref} className="py-24 relative">
      {/* Subtle glow behind section */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full opacity-[0.04] blur-[120px]"
        style={{ background: "radial-gradient(circle, #00C9A7, #3D7EFF)" }}
        aria-hidden
      />

      <div className="relative max-w-6xl mx-auto px-6">

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-mono text-teal uppercase tracking-[0.2em] mb-3">
            What actually happens
          </p>
          <h2 className="font-display font-bold text-4xl lg:text-5xl tracking-tight text-balance">
            Raw code in.
            <br />
            <span className="gradient-teal">Hardened app out.</span>
          </h2>
        </motion.div>

        {/* Risk scores — before + after */}
        <div className="flex items-center justify-between max-w-2xl mx-auto mb-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
          >
            <RiskScore from={87} to={87} run={false} />
          </motion.div>

          {/* Pipeline stages - compact horizontal */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={inView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.19, 1, 0.22, 1] }}
            className="flex items-center gap-0 origin-left"
          >
            {["analyze", "heal", "lock", "generate", "test", "export"].map((stage, i, arr) => (
              <div key={stage} className="flex items-center">
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.7 + i * 0.08 }}
                  className="flex flex-col items-center"
                >
                  <div className="w-2 h-2 rounded-full bg-teal/60 mb-1" />
                  <span className="text-[9px] font-mono text-muted-foreground/50 hidden sm:block">
                    {stage}
                  </span>
                </motion.div>
                {i < arr.length - 1 && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={inView ? { scaleX: 1 } : {}}
                    transition={{ duration: 0.3, delay: 0.75 + i * 0.08 }}
                    className="w-6 h-px bg-teal/30 origin-left mx-0.5"
                  />
                )}
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 1.8 }}
          >
            <RiskScore from={87} to={0} run={inView} />
          </motion.div>
        </div>

        {/* IDE panels — side by side */}
        <div className="grid lg:grid-cols-2 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.19, 1, 0.22, 1] }}
          >
            <IDEPanel
              title="app.py"
              badge="BEFORE"
              badgeColor="#F23B3B"
              lines={BEFORE_CODE}
              animate={inView}
              delay={0.5}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.9, ease: [0.19, 1, 0.22, 1] }}
          >
            <IDEPanel
              title="app.py"
              badge="AFTER"
              badgeColor="#00C9A7"
              lines={AFTER_CODE}
              animate={inView}
              delay={1.1}
            />
          </motion.div>
        </div>

        {/* Diff summary */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 1.6 }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          {DIFFS.map((d) => (
            <div
              key={d.label}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-teal/15 bg-teal/4 text-xs font-mono"
            >
              <span className="font-bold text-teal">+{d.value}</span>
              <span className="text-muted-foreground">{d.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
