"use client";

import { motion } from "motion/react";

export default function HowSimple() {
  return (
    <section className="py-14 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
          className="max-w-2xl"
        >
          <h2 className="font-display font-extrabold text-heading">
            Built in a day.
            <br />
            <span className="text-muted-foreground/55">Blocked for a quarter.</span>
          </h2>
          <p className="mt-4 sm:mt-6 text-base sm:text-xl text-muted-foreground/65 leading-relaxed">
            Your team ships internal AI tools with Cursor, Lovable, and Claude — in days. But every app lands at the IT gate with zero enterprise controls: no SSO, no audit logs, no compliance evidence.
          </p>
          <p className="mt-3 sm:mt-4 text-base sm:text-xl text-muted-foreground/65 leading-relaxed">
            harden.run closes that gap in minutes, so your apps reach production — hardened, approved, and enterprise-ready.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
