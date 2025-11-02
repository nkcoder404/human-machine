import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const strategy = url.searchParams.get("strategy") || "twilio-native";
  const callId = url.searchParams.get("callId") || "";
  const mediaWsUrl = process.env.MEDIA_WS_URL || "";

  if (strategy === "huggingface" || strategy === "gemini") {
    const twiml = `<Response>
      <Start>
        <Stream url="${mediaWsUrl}?callId=${encodeURIComponent(callId)}" />
      </Start>
      <Say voice="alice">Please hold while we connect the call.</Say>
    </Response>`;
    return new NextResponse(twiml, { status: 200, headers: { "Content-Type": "text/xml" } });
  }

  const twiml = `<Response><Say voice="alice">Connecting your call.</Say></Response>`;
  return new NextResponse(twiml, { status: 200, headers: { "Content-Type": "text/xml" } });
}
