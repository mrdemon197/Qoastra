import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

interface WaitlistPayload {
  name?: string;
  company?: string;
  email?: string;
  country?: string;
  shipments?: string;
  method?: string;
  website?: string; // honeypot
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidPayload(body: WaitlistPayload): body is Required<Omit<WaitlistPayload, "website">> & { website?: string } {
  return Boolean(
    body.name?.trim() &&
      body.company?.trim() &&
      body.email?.trim() &&
      EMAIL_RE.test(body.email.trim())
  );
}

export async function POST(request: NextRequest) {
  let body: WaitlistPayload;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot: if this hidden field is filled in, silently pretend success
  // without doing any real work, so bots don't learn it was rejected.
  if (body.website) {
    return NextResponse.json({ ok: true });
  }

  if (!isValidPayload(body)) {
    return NextResponse.json(
      { error: "Please provide your name, company, and a valid business email." },
      { status: 400 }
    );
  }

  const entry = {
    name: body.name!.trim(),
    company: body.company!.trim(),
    email: body.email!.trim(),
    country: body.country?.trim() || "",
    shipments: body.shipments?.trim() || "",
    method: body.method?.trim() || "",
    submitted_at: new Date().toISOString(),
  };

  const formspreeEndpoint = process.env.WAITLIST_FORMSPREE_ENDPOINT;
  const supabaseUrl = process.env.WAITLIST_SUPABASE_URL;
  const supabaseKey = process.env.WAITLIST_SUPABASE_ANON_KEY;

  try {
    if (formspreeEndpoint) {
      const res = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(entry),
      });
      if (!res.ok) {
        throw new Error(`Formspree responded with ${res.status}`);
      }
      return NextResponse.json({ ok: true });
    }

    if (supabaseUrl && supabaseKey) {
      const res = await fetch(`${supabaseUrl}/rest/v1/waitlist`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          Prefer: "return=minimal",
        },
        body: JSON.stringify(entry),
      });
      if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(`Supabase responded with ${res.status}: ${text}`);
      }
      return NextResponse.json({ ok: true });
    }

    // -----------------------------------------------------------------
    // Fallback: no backend configured yet. This logs the submission to
    // the server console so `npm run dev` works out of the box, but it
    // does NOT persist anything. Configure WAITLIST_FORMSPREE_ENDPOINT or
    // WAITLIST_SUPABASE_URL / WAITLIST_SUPABASE_ANON_KEY in .env.local
    // before launch — see .env.example.
    // -----------------------------------------------------------------
    console.log("[waitlist] New signup (no backend configured — not persisted):", entry);
    return NextResponse.json({ ok: true, persisted: false });
  } catch (err) {
    console.error("[waitlist] Failed to record signup:", err);
    return NextResponse.json(
      { error: "We couldn't save your signup right now. Please try again in a moment." },
      { status: 502 }
    );
  }
}
