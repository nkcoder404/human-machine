import { NextResponse } from "next/server";

/**
 * Proxy an audio chunk to the Python ML service (/predict) and return JSON result.
 * Accepts multipart/form-data with "file" and optional "callId".
 */
export async function POST(req: Request) {
  try {
    // Forward body to HF service
    const hfUrl = process.env.HF_SERVICE_URL || "http://localhost:8001/predict";
    const forwarded = await fetch(hfUrl, {
      method: "POST",
      headers: {
        // do not override multipart headers; let fetch forward the Request body and headers
      } as any,
      body: await req.arrayBuffer(),
    });

    const json = await forwarded.json();
    return NextResponse.json(json);
  } catch (err: any) {
    console.error("POST /api/predict error:", err);
    return NextResponse.json({ error: "predict failed" }, { status: 500 });
  }
}
