"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const LINKS = [
  { label: "How it works", href: "#how-it-works" },
  { label: "For IT",       href: "#for-it" },
];

const CALENDLY = "https://calendar.app.google/KMN3daZb2NV7Bg8N8";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open,     setOpen]     = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-500",
          scrolled ? "glass-strong py-3" : "bg-transparent py-4 sm:py-5"
        )}
      >
        <nav className="mx-auto max-w-6xl px-5 sm:px-8 flex items-center justify-between gap-4">
          {/* Wordmark */}
          <a href="/" aria-label="harden.run home">
            <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight">
              harden<span className="gradient-teal">.run</span>
            </span>
          </a>

          {/* Desktop */}
          <ul className="hidden md:flex items-center gap-1">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-white/[0.03]"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-5">
            <a
              href={CALENDLY}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Talk to us
            </a>
            <a
              href="#waitlist"
              className="px-4 py-2 text-sm font-semibold rounded-xl bg-teal text-[#080A0E]
                         hover:opacity-90 transition-opacity glow-teal-sm"
            >
              Get early access
            </a>
          </div>

          {/* Mobile burger */}
          <button
            className="md:hidden p-2 text-muted-foreground hover:text-foreground"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-x-0 top-[60px] z-40 glass-strong border-b border-border px-5 py-4 md:hidden"
          >
            <ul className="flex flex-col gap-1 mb-4">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block px-3 py-3 text-base text-muted-foreground hover:text-foreground rounded-xl hover:bg-white/[0.03] transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#waitlist"
              onClick={() => setOpen(false)}
              className="block text-center px-4 py-3 rounded-xl bg-teal text-[#080A0E] font-semibold text-base"
            >
              Get early access
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
