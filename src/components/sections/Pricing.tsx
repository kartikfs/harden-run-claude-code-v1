"use client";

import { motion } from "motion/react";
import { Check } from "lucide-react";

const CALENDLY = "https://calendar.app.google/KMN3daZb2NV7Bg8N8";

const TIERS = [
  {
    name: "Starter",
    price: "Free",
    sub: "Free to start",
    description: "For teams exploring AI-built internal tools.",
    cta: "Get early access",
    ctaHref: "#waitlist",
    accent: "teal",
    features: [
      "Up to 3 apps",
      "Automated security hardening",
      "Risk score report",
      "IT review dashboard",
      "Email support",
    ],
    highlight: false,
  },
  {
    name: "Enterprise",
    price: "Custom",
    sub: "Volume pricing",
    description: "For organizations with serious compliance requirements.",
    cta: "Talk to us",
    ctaHref: CALENDLY,
    ctaExternal: true,
    accent: "blue",
    features: [
      "Unlimited apps",
      "Everything in Starter",
      "SSO & SCIM provisioning",
      "SOC 2 / HIPAA audit exports",
      "Custom approval workflows",
      "SLA + dedicated support",
      "On-prem deployment option",
    ],
    highlight: true,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-20 sm:py-28">
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 w-[600px] h-[400px]
                   rounded-full -translate-x-1/2 -translate-y-1/2 opacity-[0.03] blur-[120px]"
        style={{ background: "linear-gradient(135deg, #00C9A7, #3D7EFF)" }}
        aria-hidden
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1.0, ease: [0.19, 1, 0.22, 1] }}
          className="mb-12 sm:mb-16"
        >
          <p className="font-mono text-xs text-teal uppercase tracking-[0.2em] mb-4">
            Pricing
          </p>
          <h2 className="font-display font-extrabold text-heading text-balance">
            Start free.
            <br />
            <span className="text-muted-foreground/55">Scale when ready.</span>
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {TIERS.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 56, filter: "blur(12px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.95, delay: i * 0.14, ease: [0.19, 1, 0.22, 1] }}
              className="relative flex flex-col rounded-2xl border p-7 sm:p-8"
              style={{
                background: tier.highlight ? "rgba(61,126,255,0.04)" : "#0F1117",
                borderColor: tier.highlight
                  ? "rgba(61,126,255,0.25)"
                  : "rgba(255,255,255,0.07)",
              }}
            >
              {/* Popular badge */}
              {tier.highlight && (
                <div
                  className="absolute -top-3 left-6 px-3 py-1 rounded-full text-[10px] font-mono font-semibold"
                  style={{ background: "#3D7EFF", color: "#fff" }}
                >
                  For compliance teams
                </div>
              )}

              {/* Name + price */}
              <div className="mb-6">
                <p
                  className="font-mono text-xs uppercase tracking-[0.15em] mb-3"
                  style={{ color: tier.accent === "teal" ? "#00C9A7" : "#3D7EFF" }}
                >
                  {tier.name}
                </p>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="font-display font-extrabold text-4xl sm:text-5xl">
                    {tier.price}
                  </span>
                  <span className="text-xs font-mono text-muted-foreground/40">
                    {tier.sub}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground/60 mt-2 leading-relaxed">
                  {tier.description}
                </p>
              </div>

              {/* Features */}
              <ul className="flex flex-col gap-2.5 mb-8 flex-1">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-muted-foreground/80">
                    <Check
                      className="w-4 h-4 shrink-0 mt-0.5"
                      style={{ color: tier.accent === "teal" ? "#00C9A7" : "#3D7EFF" }}
                    />
                    {f}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              {tier.ctaExternal ? (
                <a
                  href={tier.ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center px-5 py-3 rounded-xl text-sm font-semibold transition-opacity hover:opacity-90"
                  style={{ background: "#3D7EFF", color: "#fff" }}
                >
                  {tier.cta}
                </a>
              ) : (
                <a
                  href={tier.ctaHref}
                  className="block text-center px-5 py-3 rounded-xl text-sm font-semibold transition-opacity hover:opacity-90 glow-teal-sm"
                  style={{ background: "#00C9A7", color: "#080A0E" }}
                >
                  {tier.cta}
                </a>
              )}
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 text-xs font-mono text-muted-foreground/50"
        >
          No credit card required during beta. Pricing subject to change.
        </motion.p>
      </div>
    </section>
  );
}
