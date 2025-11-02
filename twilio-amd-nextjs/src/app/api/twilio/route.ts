import { NextResponse } from 'next/server';
import twilio from 'twilio';

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = twilio(accountSid, authToken);

export async function POST(req) {
    const { to, from } = await req.json();

    try {
        const call = await client.calls.create({
            to,
            from,
            statusCallback: `${process.env.NEXT_PUBLIC_BASE_URL}/api/twilio/callback`,
            statusCallbackEvent: ['completed', 'answered', 'busy', 'failed'],
            machineDetection: 'Enable',
        });

        return NextResponse.json({ success: true, callSid: call.sid });
    } catch (error) {
        console.error('Error making call:', error);
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}