import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const message = String(body.message ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const type = String(body.type ?? "contact").trim();
    const role = String(body.role ?? "").trim();
    const company = String(body.company ?? "").trim();
    const timeline = String(body.timeline ?? "").trim();
    const scale = String(body.scale ?? "").trim();
    const scopes = Array.isArray(body.scopes)
      ? body.scopes.map((s: unknown) => String(s)).filter(Boolean)
      : [];

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Please fill in your name, email, and message." },
        { status: 400 }
      );
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValid) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const referenceId = `SN-${Date.now().toString(36).toUpperCase()}`;

    // Log inquiry server-side; connect SMTP/Resend/Slack webhook via env vars in production.
    console.info("[SecureNode Inquiry]", {
      referenceId,
      type,
      role: role || undefined,
      name,
      email,
      company: company || undefined,
      phone: phone || undefined,
      timeline: timeline || undefined,
      scale: scale || undefined,
      scopes: scopes.length ? scopes : undefined,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json({
      ok: true,
      referenceId,
      message: "Inquiry received. Our security team will respond shortly.",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
