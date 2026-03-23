"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";

const METRICS = [
  { value: 4,  suffix: " min", label: "Average to harden",    note: "from upload to approval-ready" },
  { value: 94, suffix: "%",    label: "Risk reduction",        note: "average per app" },
  { value: 0,  suffix: "",     label: "Incidents post-deploy", note: "with harden.run in the loop" },
];

/* Tools that produce the apps harden.run secures */
const STACK = [
  {
    name: "Cursor", desc: "AI code editor", color: "#E8E8E8",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
        <path d="M4 3L4 18L8.5 13.5L11.5 20L13.5 19L10.5 12.5H17L4 3Z" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "Claude", desc: "Anthropic", color: "#CC8C64",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
        <path d="M12 2L15.5 8.5H20L16 13L17.5 19L12 16L6.5 19L8 13L4 8.5H8.5L12 2Z" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "Replit", desc: "Browser IDE", color: "#F15A24",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
        <rect x="4" y="4" width="7" height="5" rx="1" fill="currentColor" />
        <rect x="4" y="10" width="16" height="5" rx="1" fill="currentColor" />
        <rect x="4" y="16" width="7" height="4" rx="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "Lovable", desc: "Full-stack AI", color: "#FF64A0",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
        <path d="M12 20C12 20 3 14 3 8.5C3 6 5 4 7.5 4C9.24 4 10.91 5.01 12 6.7C13.09 5.01 14.76 4 16.5 4C19 4 21 6 21 8.5C21 14 12 20 12 20Z" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "Bolt", desc: "StackBlitz AI", color: "#64B4FF",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
        <path d="M13 2L4 14H11L10 22L20 10H13L13 2Z" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "v0", desc: "Vercel AI", color: "#E8E8E8",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
        <path d="M12 3L22 20H2L12 3Z" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "Copilot", desc: "GitHub AI", color: "#7B68EE",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
        <circle cx="12" cy="9" r="5" fill="currentColor" opacity="0.9" />
        <path d="M7 14C4 15 3 18 3 20H21C21 18 20 15 17 14" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <circle cx="9" cy="9" r="1.5" fill="#0A0B0F" />
        <circle cx="15" cy="9" r="1.5" fill="#0A0B0F" />
      </svg>
    ),
  },
  {
    name: "Windsurf", desc: "Codeium IDE", color: "#00C9A7",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
        <path d="M3 8C8 6 16 8 21 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M3 13C9 11 15 13 21 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M3 18C7 16 17 18 21 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
];

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [n, setN] = useState(0);
  const ref       = useRef<HTMLSpanElement>(null);
  const inView    = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!inView || target === 0) return;
    const dur = 2000;
    const t0  = Date.now();
    const tick = () => {
      const p = Math.min((Date.now() - t0) / dur, 1);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, target]);

  return <span ref={ref} className="tabular-nums">{n.toLocaleString()}{suffix}</span>;
}

export default function SocialProof() {
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-16 sm:space-y-20">

        {/* Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {METRICS.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, delay: i * 0.12, ease: [0.19, 1, 0.22, 1] }}
              className="p-6 sm:p-8 rounded-2xl border border-border/50 bg-surface text-center"
            >
              <p className="font-display font-extrabold text-teal mb-2"
                 style={{ fontSize: "clamp(48px, 6vw, 72px)", lineHeight: 1 }}>
                <Counter target={m.value} suffix={m.suffix} />
              </p>
              <p className="text-base sm:text-lg font-semibold mb-1">{m.label}</p>
              <p className="text-sm text-muted-foreground">{m.note}</p>
            </motion.div>
          ))}
        </div>

        {/* Stack compatibility */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
        >
          <p className="text-xs font-mono text-muted-foreground/50 uppercase tracking-[0.2em] mb-6 sm:mb-8">
            Works with apps built in
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {STACK.map((tool, i) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.6, delay: i * 0.06, ease: [0.19, 1, 0.22, 1] }}
                className="flex items-center gap-3 p-4 rounded-xl border"
                style={{
                  background:  `rgba(${hexToRgb(tool.color)}, 0.04)`,
                  borderColor: `rgba(${hexToRgb(tool.color)}, 0.14)`,
                }}
              >
                {/* Brand icon */}
                <span className="shrink-0" style={{ color: tool.color }}>
                  {tool.icon}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold truncate" style={{ color: tool.color }}>
                    {tool.name}
                  </p>
                  <p className="text-[11px] text-muted-foreground/50 truncate">{tool.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* util — convert hex to "r, g, b" string for rgba() */
function hexToRgb(hex: string): string {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `${r}, ${g}, ${b}`;
}
