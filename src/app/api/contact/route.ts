import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
  consent?: boolean;
  website?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Silent accept for honeypot bot submissions
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const name = (body.name || "").trim();
    const email = (body.email || "").trim();
    const message = (body.message || "").trim();

    if (name.length < 2 || name.length > 120) {
      return NextResponse.json(
        { ok: false, error: "Bitte geben Sie einen gültigen Namen an." },
        { status: 400 },
      );
    }

    if (!EMAIL_PATTERN.test(email) || email.length > 180) {
      return NextResponse.json(
        { ok: false, error: "Bitte geben Sie eine gültige E-Mail-Adresse an." },
        { status: 400 },
      );
    }

    if (message.length < 10 || message.length > 4000) {
      return NextResponse.json(
        {
          ok: false,
          error: "Bitte formulieren Sie Ihre Nachricht (mindestens 10 Zeichen).",
        },
        { status: 400 },
      );
    }

    if (!body.consent) {
      return NextResponse.json(
        { ok: false, error: "Bitte bestätigen Sie den Datenschutzhinweis." },
        { status: 400 },
      );
    }

    // Phase 1: Validated intake endpoint.
    // Connect a verified mail transport (e.g., SMTP / Resend / webhook) via server env vars in Phase 2.
    return NextResponse.json(
      { ok: true, receivedAt: new Date().toISOString() },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Ungültiges Anfrageformat." },
      { status: 400 },
    );
  }
}
