import { NextResponse } from "next/server";

/**
 * Webhook receiver for Twilio / Jambonz AMD & status callbacks.
 * Validate signature (Twilio) or auth (Jambonz) before trusting payload.
 * Persist CallEvent and AMDResult to DB and notify UI (SSE/WS).
 */
export async function POST(req: Request) {
  try {
    // Twilio sends application/x-www-form-urlencoded; parse as form data.
    const form = await req.formData().then((fd) => Object.fromEntries(fd));
    console.log("amd-events payload:", form);

    // TODO:
    // - verify Twilio signature
    // - find Call by CallSid or callId and update status
    // - insert CallEvent and AMDResult (Prisma)
    // - notify UI clients (SSE/WS)

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error("amd-events error:", err);
    return NextResponse.json({ error: err?.message ?? "failed" }, { status: 500 });
  }
}
