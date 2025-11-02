import { NextResponse } from 'next/server';
import twilio from 'twilio';

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = twilio(accountSid, authToken);

export async function POST(request: Request) {
    const { event, callSid, status } = await request.json();

    try {
        // Handle different Twilio events
        switch (event) {
            case 'call.status':
                // Process call status updates
                await handleCallStatus(callSid, status);
                break;
            // Add more cases as needed for other events
            default:
                return NextResponse.json({ message: 'Event not handled' }, { status: 400 });
        }

        return NextResponse.json({ message: 'Success' }, { status: 200 });
    } catch (error) {
        console.error('Error handling Twilio event:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}

async function handleCallStatus(callSid: string, status: string) {
    // Implement logic to handle call status updates
    console.log(`Call SID: ${callSid}, Status: ${status}`);
    // You can add further processing or database updates here
}