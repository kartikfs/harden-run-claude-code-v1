"use client";

import dynamic from "next/dynamic";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

const ParticleNetwork = dynamic(
  () => import("@/components/three/ParticleNetwork"),
  { ssr: false }
);

const CALENDLY = "https://calendar.app.google/KMN3daZb2NV7Bg8N8";

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden px-5 sm:px-6">

      {/* 3D particle network fills the whole hero */}
      <div className="absolute inset-0 opacity-55 pointer-events-none" aria-hidden>
        <ParticleNetwork />
      </div>

      {/* Radial vignette so text pops over the 3D */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 75% 75% at 50% 50%, transparent 20%, rgba(8,10,14,0.85) 75%, #080A0E 100%)",
        }}
        aria-hidden
      />

      {/* Main content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto text-center">

        {/* Status pill */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-teal/20 bg-teal/5 text-xs font-mono text-teal mb-8 sm:mb-10"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse-r shrink-0" />
          Now in private beta
        </motion.div>

        {/* Headline — each line breaks on its own line, fluid size */}
        <div className="mb-6 sm:mb-8 space-y-1">
          {[
            { t: "Ship without",   cls: "text-foreground" },
            { t: "fear.",          cls: "gradient-teal" },
          ].map((line, i) => (
            <div key={i} className="overflow-hidden">
              <motion.h1
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.85,
                  delay: 0.2 + i * 0.12,
                  ease: [0.19, 1, 0.22, 1],
                }}
                className={`font-display font-extrabold text-display ${line.cls} block`}
              >
                {line.t}
              </motion.h1>
            </div>
          ))}
        </div>

        {/* One-sentence pitch */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          harden.run secures every AI app your team builds — automatically.
          <br className="hidden sm:block" />
          <span className="text-foreground/75"> Zero YAML. Zero DevOps. IT stays in control.</span>
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.65 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
        >
          <a
            href="#waitlist"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5
                       px-7 py-3.5 rounded-xl bg-teal text-[#080A0E] font-semibold text-base
                       hover:opacity-90 transition-opacity glow-teal"
          >
            Get early access
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
          <a
            href={CALENDLY}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2
                       px-7 py-3.5 rounded-xl border border-border hover:border-white/12
                       hover:bg-white/[0.025] text-base text-muted-foreground
                       hover:text-foreground transition-all"
          >
            Talk to an expert
          </a>
        </motion.div>

        {/* Stack strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mt-14 sm:mt-16"
        >
          <p className="text-xs font-mono text-muted-foreground/40 uppercase tracking-[0.2em] mb-5">
            Works with apps built in
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {[
              { name: "Cursor",   color: "rgba(255,255,255,0.18)" },
              { name: "Claude",   color: "rgba(204,140,100,0.6)"  },
              { name: "Replit",   color: "rgba(241,90,36,0.55)"   },
              { name: "Lovable",  color: "rgba(255,100,160,0.5)"  },
              { name: "Bolt",     color: "rgba(100,180,255,0.55)" },
              { name: "v0",       color: "rgba(255,255,255,0.18)" },
            ].map(({ name, color }) => (
              <span
                key={name}
                className="px-3 py-1.5 rounded-full text-xs font-semibold select-none"
                style={{
                  color,
                  background:  `${color.replace(/[\d.]+\)$/, "0.06)")}`,
                  border:      `1px solid ${color.replace(/[\d.]+\)$/, "0.15)")}`,
                }}
              >
                {name}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-mono text-muted-foreground/30 uppercase tracking-widest">scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-teal/40 to-transparent"
        />
      </motion.div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 inset-x-0 h-40 pointer-events-none"
        style={{ background: "linear-gradient(to top, #080A0E, transparent)" }}
      />
    </section>
  );
}
