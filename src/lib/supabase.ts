import { createClient } from "@supabase/supabase-js";

function getClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error("Supabase env vars not set.");
  return createClient(url, key);
}

// ─── Free-email domain blocklist ─────────────────────────────────
const FREE_DOMAINS = new Set([
  "gmail.com","googlemail.com","yahoo.com","yahoo.co.uk","yahoo.co.in",
  "outlook.com","hotmail.com","hotmail.co.uk","live.com","msn.com",
  "icloud.com","me.com","mac.com","aol.com","protonmail.com",
  "proton.me","tutanota.com","zoho.com","yandex.com","yandex.ru",
  "mail.com","gmx.com","gmx.net","inbox.com","fastmail.com",
  "hey.com","duck.com","pm.me",
]);

export function isWorkEmail(email: string): boolean {
  const domain = email.split("@")[1]?.toLowerCase();
  if (!domain) return false;
  return !FREE_DOMAINS.has(domain);
}

// ─── Waitlist submission ──────────────────────────────────────────
export async function joinWaitlist(email: string): Promise<{ error: string | null }> {
  if (!isWorkEmail(email)) {
    return { error: "Please use your work email — Harder is enterprise-only." };
  }

  const { error } = await getClient()
    .from("waitlist")
    .insert([{ email: email.toLowerCase().trim() }]);

  if (error) {
    if (error.code === "23505") {
      return { error: "You're already on the list. We'll be in touch." };
    }
    return { error: "Something went wrong. Please try again." };
  }

  return { error: null };
}
