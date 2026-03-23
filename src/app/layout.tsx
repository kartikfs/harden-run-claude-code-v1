import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Manrope, Fira_Code } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

// Display / headings — variable optical size, used by high-end design studios
const bricolage = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz", "wdth"],
});

// Body — precise, geometric, highly legible at all sizes
const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

// Code — distinctively technical with ligatures
const firaCode = Fira_Code({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://harden.run"),
  title: {
    default: "harden.run — Enterprise-ready AI apps in minutes",
    template: "%s | harden.run",
  },
  description:
    "Your team built it with Cursor or Claude. harden.run makes it enterprise-ready — SSO, audit logs, network isolation, IT approval. Ship to production in minutes, not months.",
  keywords: [
    "vibe coding", "AI apps", "internal tools", "security hardening",
    "IT governance", "enterprise security", "DevSecOps", "shadow IT",
    "Cursor", "Lovable", "compliance", "SOC 2",
  ],
  openGraph: {
    title: "harden.run — Enterprise-ready AI apps in minutes",
    description:
      "Your team built it with Cursor or Claude. harden.run makes it enterprise-ready — SSO, audit logs, compliance, IT approval. Ship in minutes, not months.",
    type: "website",
    url: "https://harden.run",
    siteName: "harden.run",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "harden.run — Enterprise-ready AI apps in minutes",
    description:
      "Your team built it with Cursor or Claude. harden.run makes it enterprise-ready in minutes.",
    creator: "@hardenrun",
    site: "@hardenrun",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#080A0E",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${manrope.variable} ${firaCode.variable} dark h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col antialiased grain">
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  );
}
