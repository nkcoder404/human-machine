import { NextResponse } from 'next/server';
import twilio from 'twilio';
import { z } from 'zod';

const twilioClient = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

const DialRequestSchema = z.object({
  targetNumber: z.string().min(1, 'Target number is required'),
  amdStrategy: z.enum(['twilio_native', 'jambonz', 'hugging_face', 'gemini']),
});

export async function POST(request: Request) {
  try {
    const { targetNumber, amdStrategy } = DialRequestSchema.parse(await request.json());

    const call = await twilioClient.calls.create({
      to: targetNumber,
      from: process.env.TWILIO_PHONE_NUMBER,
      machineDetection: amdStrategy === 'twilio_native' ? 'Enable' : undefined,
      statusCallback: `${process.env.NEXT_PUBLIC_BASE_URL}/api/twilio`,
      statusCallbackEvent: ['completed'],
    });

    return NextResponse.json({ callSid: call.sid, status: 'initiated' });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}