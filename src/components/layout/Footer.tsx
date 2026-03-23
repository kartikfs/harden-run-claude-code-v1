import { Separator } from "@/components/ui/separator";

const CALENDLY = "https://calendar.app.google/KMN3daZb2NV7Bg8N8";

const LINKS = {
  Product:  ["How it works", "For builders", "For IT teams", "Changelog"],
  Security: ["Approach", "Compliance", "SOC 2", "Disclosure"],
  Company:  ["About", "Blog", "Careers", "Privacy"],
};

export default function Footer() {
  return (
    <footer className="border-t border-border/40">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          <div className="col-span-2 md:col-span-1">
            <a href="/" className="block mb-3">
              <span className="font-display font-bold text-lg">
                harden<span className="gradient-teal">.run</span>
              </span>
            </a>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4">
              Your team builds.
              <br />We secure. IT approves.
            </p>
            <a
              href={CALENDLY}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-teal hover:underline underline-offset-4"
            >
              Talk to an expert →
            </a>
          </div>

          {Object.entries(LINKS).map(([group, items]) => (
            <div key={group}>
              <p className="text-xs font-mono text-muted-foreground/50 uppercase tracking-[0.15em] mb-4">
                {group}
              </p>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="bg-border/40 mb-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground/40">
          <p>© 2025 harden.run</p>
          <div className="flex items-center gap-1.5 font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse-r" />
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  );
}
