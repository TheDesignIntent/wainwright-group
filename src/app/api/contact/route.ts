import { NextResponse } from "next/server";

const interests = [
  "Buying",
  "Selling",
  "Investing",
  "Relocating",
  "Veterans",
  "Something else",
] as const;

function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function env(name: string): string | undefined {
  const value = process.env[name]?.trim();
  return value ? value : undefined;
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Send the form as JSON." },
      { status: 400 },
    );
  }

  if (!payload || typeof payload !== "object") {
    return NextResponse.json(
      { ok: false, error: "Missing form fields." },
      { status: 400 },
    );
  }

  const data = payload as Record<string, unknown>;
  if (clean(data.company, 200)) {
    return NextResponse.json({ ok: true });
  }

  const lead = {
    name: clean(data.name, 120),
    email: clean(data.email, 200),
    phone: clean(data.phone, 40),
    interest: clean(data.interest, 40),
    message: clean(data.message, 5000),
  };

  const errors: Record<string, string> = {};
  if (lead.name.length < 2) errors.name = "Please add your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
    errors.email = "Please add a valid email.";
  }
  if (
    lead.interest &&
    !interests.includes(lead.interest as (typeof interests)[number])
  ) {
    errors.interest = "Choose a topic from the list.";
  }
  if (lead.message.length < 10) {
    errors.message = "Please add a few sentences so Kat knows how to help.";
  }
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  const text = [
    `Name: ${lead.name}`,
    `Email: ${lead.email}`,
    `Phone: ${lead.phone || "not provided"}`,
    `Interest: ${lead.interest || "not specified"}`,
    "",
    lead.message,
    "",
    "Sent from https://katwainwright.com",
  ].join("\n");

  const webhook = env("CONTACT_WEBHOOK_URL");
  const resendKey = env("RESEND_API_KEY");
  const to = env("CONTACT_TO_EMAIL") ?? "kat@bramlettpartners.com";
  const from = env("CONTACT_FROM_EMAIL");

  try {
    if (webhook) {
      const response = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...lead,
          source: "https://katwainwright.com",
        }),
      });
      if (!response.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "The message could not be delivered. Please call or email Kat directly.",
          },
          { status: 502 },
        );
      }
      return NextResponse.json({ ok: true });
    }

    if (resendKey && from) {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: lead.email,
          subject: `Website inquiry from ${lead.name}`,
          text,
        }),
      });
      if (!response.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "The message could not be delivered. Please call or email Kat directly.",
          },
          { status: 502 },
        );
      }
      return NextResponse.json({ ok: true });
    }
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "The message could not be delivered. Please call or email Kat directly.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json(
    {
      ok: false,
      code: "not_configured",
      error:
        "This form is not connected to email yet. Call 512-484-1324 or email kat@bramlettpartners.com.",
    },
    { status: 503 },
  );
}
