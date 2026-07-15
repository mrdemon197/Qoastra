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

function isValidPayload(
  body: WaitlistPayload
): body is Required<Omit<WaitlistPayload, "website">> & { website?: string } {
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
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 }
    );
  }

  // Honeypot
  if (body.website) {
    return NextResponse.json({ ok: true });
  }

  if (!isValidPayload(body)) {
    return NextResponse.json(
      {
        error:
          "Please provide your name, company, and a valid business email.",
      },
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

  const supabaseUrl =
    process.env.WAITLIST_SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL;

  const supabaseKey =
    process.env.WAITLIST_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  console.log("[waitlist] Environment Check", {
    formspree: !!formspreeEndpoint,
    supabaseUrl: !!supabaseUrl,
    supabaseKey: !!supabaseKey,
  });

  try {
    if (formspreeEndpoint) {
      const res = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(entry),
      });

      if (!res.ok) {
        throw new Error(`Formspree responded with ${res.status}`);
      }

      return NextResponse.json({ ok: true });
    }

    if (supabaseUrl && supabaseKey) {
      console.log(
        "[waitlist] Submitting to Supabase REST API:",
        `${supabaseUrl}/rest/v1/waitlist`
      );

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

      console.log("[waitlist] Supabase HTTP Status:", res.status);

      if (!res.ok) {
        const text = await res.text().catch(() => "");
        const logMessage = `Supabase responded with ${res.status}: ${text}`;
        console.error("[waitlist] Supabase Error Response:", logMessage);
        throw new Error(logMessage);
      }

      console.log("[waitlist] Successfully inserted into Supabase");
      return NextResponse.json({ ok: true });
    }

    console.log(
      "[waitlist] New signup (no backend configured - not persisted):",
      entry
    );

    return NextResponse.json({ ok: true, persisted: false });
  } catch (err) {
    console.error("[waitlist] Failed to record signup:", err);

    return NextResponse.json(
      {
        error:
          "We couldn't save your signup right now. Please try again in a moment.",
      },
      { status: 502 }
    );
  }
}
