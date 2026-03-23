"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { joinWaitlist } from "@/lib/supabase";
import { cn } from "@/lib/utils";

const CALENDLY = "https://calendar.app.google/KMN3daZb2NV7Bg8N8";
type S = "idle" | "loading" | "success" | "error";

export default function Waitlist() {
  const [email,   setEmail]   = useState("");
  const [status,  setStatus]  = useState<S>("idle");
  const [message, setMessage] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || status === "loading") return;
    setStatus("loading");
    const { error } = await joinWaitlist(email);
    if (error) { setStatus("error"); setMessage(error); }
    else        { setStatus("success"); }
  }

  return (
    <section id="waitlist" className="relative py-24">
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[240px] rounded-full bg-teal opacity-[0.08] blur-[100px]"
        aria-hidden
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.0, ease: [0.19, 1, 0.22, 1] }}
        >
          <h2 className="font-display font-bold text-4xl lg:text-5xl tracking-tight mb-4 text-balance">
            Ship your first hardened
            <br />
            <span className="gradient-teal">app today.</span>
          </h2>
          <p className="text-muted-foreground mb-10">
            Work email only. Enterprise teams, cohort onboarding.
          </p>

          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                key="ok"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-3 p-6 rounded-2xl border border-teal/25 bg-teal/5"
              >
                <CheckCircle2 className="w-8 h-8 text-teal" />
                <p className="text-sm">You&apos;re on the list. We&apos;ll be in touch.</p>
                <a
                  href={CALENDLY}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-teal hover:underline underline-offset-4"
                >
                  Book a demo while you wait →
                </a>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={submit} className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); if (status === "error") setStatus("idle"); }}
                    placeholder="you@company.com"
                    required
                    className={cn(
                      "w-full px-4 py-3 rounded-xl text-sm bg-surface border transition-all outline-none",
                      "placeholder:text-muted-foreground/40 text-foreground",
                      "focus:border-teal/40 focus:ring-2 focus:ring-teal/12",
                      status === "error" ? "border-destructive/50" : "border-border hover:border-white/12"
                    )}
                  />
                  <AnimatePresence>
                    {status === "error" && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="absolute -bottom-6 left-0 flex items-center gap-1 text-xs text-destructive"
                      >
                        <AlertCircle className="w-3 h-3" />{message}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="group inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl
                             bg-teal text-[#080A0E] font-semibold text-sm
                             hover:opacity-90 transition-opacity glow-teal-sm
                             disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap min-w-[150px]"
                >
                  {status === "loading"
                    ? <Loader2 className="w-4 h-4 animate-spin" />
                    : <>Get early access <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" /></>
                  }
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          {status !== "success" && (
            <p className="mt-8 text-xs text-muted-foreground/40 font-mono">
              Or{" "}
              <a
                href={CALENDLY}
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal/60 hover:text-teal underline-offset-4 hover:underline"
              >
                talk to an expert directly.
              </a>
            </p>
          )}
        </motion.div>
        </div>
      </div>
    </section>
  );
}
