import { NextResponse } from "next/server";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  company?: unknown; // honeypot
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Honeypot check (silently accept bots without dispatching)
  if (typeof body.company === "string" && body.company.trim().length > 0) {
    return NextResponse.json({ ok: true, delivered: false });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  const fieldErrors: Record<string, string> = {};
  if (name.length < 2 || name.length > 120) {
    fieldErrors.name = "Please enter your name (2–120 characters).";
  }
  if (!EMAIL_RE.test(email) || email.length > 160) {
    fieldErrors.email = "Please provide a valid email address.";
  }
  if (message.length < 10 || message.length > 3000) {
    fieldErrors.message = "Please write a message of at least 10 characters.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please correct the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const resendKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL ?? "KAGE Portfolio <onboarding@resend.dev>";

  // Honest unconfigured fallback — never fake email delivery
  if (!resendKey || !toEmail) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        error:
          "Message validated, but mail delivery is not configured yet. Add RESEND_API_KEY and CONTACT_TO_EMAIL in .env.local (or set your direct email in src/data/portfolio.ts).",
      },
      { status: 503 }
    );
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[KAGE] Correspondence from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    });

    if (!res.ok) {
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          error:
            "The email service declined this request. Please retry shortly or contact directly once your email link is set.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, delivered: true });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        error: "Unable to reach the email service right now. Please try again.",
      },
      { status: 502 }
    );
  }
}
