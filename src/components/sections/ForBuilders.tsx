"use client";

import { motion } from "motion/react";
import { Upload, Zap, CheckCircle } from "lucide-react";

const STEPS = [
  {
    icon: Upload,
    step: "01",
    title: "Connect your code.",
    body: "Drop a GitHub repo or upload a ZIP. No agents, no SDKs, no integration tax. If it runs, we can harden it.",
  },
  {
    icon: Zap,
    step: "02",
    title: "We run the pipeline.",
    body: "Analyze. Heal. Lock. Generate. Test. Export. Six stages of automated security work happen in under 3 minutes.",
  },
  {
    icon: CheckCircle,
    step: "03",
    title: "IT approves. App goes live.",
    body: "Your app lands in the review queue with a risk score and fix summary. IT clicks approve. Your app is live — hardened by default.",
  },
];

export default function ForBuilders() {
  return (
    <section id="for-builders" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left copy */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
          >
            <p className="text-xs font-mono text-teal uppercase tracking-widest mb-3">For the builders</p>
            <h2
              className="font-display text-4xl lg:text-5xl font-semibold leading-[1.1] tracking-tight mb-6 text-balance"
              style={{ fontVariationSettings: "'opsz' 72, 'wght' 600" }}
            >
              You built something great.
              <br />
              <span className="text-muted-foreground/60">Don't let security stop it.</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed max-w-md">
              Harder was built for the person who uses Cursor or Claude to build
              real internal tools — and then watches IT reject them for two weeks.
              Ship faster. Ship safer. Ship with confidence.
            </p>
          </motion.div>

          {/* Right: three steps */}
          <div className="space-y-5">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.1, ease: [0.19, 1, 0.22, 1] }}
                  className="group flex gap-5 p-5 rounded-2xl border border-border/50 hover:border-teal/20 hover:bg-white/[0.02] transition-all duration-300"
                >
                  <div className="flex-shrink-0 flex flex-col items-center gap-2 pt-0.5">
                    <div className="p-2.5 rounded-xl bg-teal/8 border border-teal/20 group-hover:glow-teal-sm transition-all duration-300">
                      <Icon className="w-4 h-4 text-teal" strokeWidth={1.5} />
                    </div>
                    {i < STEPS.length - 1 && (
                      <div className="w-px h-full min-h-[20px] bg-border/50 group-hover:bg-teal/20 transition-colors" />
                    )}
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-muted-foreground/50 mb-1 block">{s.step}</span>
                    <h3 className="font-display font-semibold text-lg mb-1.5"
                        style={{ fontVariationSettings: "'opsz' 24, 'wght' 600" }}>
                      {s.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{s.body}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
