import { NextResponse } from "next/server";

type Body = Record<string, unknown>;

const str = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Pretend success, drop the message.
  if (str(body.company)) return NextResponse.json({ ok: true });

  const booking = {
    name: str(body.name, 120),
    email: str(body.email, 200),
    phone: str(body.phone, 60),
    service: str(body.service, 120),
    message: str(body.message),
  };

  if (!booking.name || (!booking.email && !booking.phone)) {
    return NextResponse.json({ ok: false, error: "Name and an email or phone number are required." }, { status: 422 });
  }
  if (booking.email && !/^\S+@\S+\.\S+$/.test(booking.email)) {
    return NextResponse.json({ ok: false, error: "Invalid email address." }, { status: 422 });
  }

  // TODO: deliver the request — e.g. send an email with Resend/SMTP or save it to a database.
  // Until then it is written to the server log so nothing is lost in development.
  console.info("[booking request]", booking);

  return NextResponse.json({ ok: true });
}
