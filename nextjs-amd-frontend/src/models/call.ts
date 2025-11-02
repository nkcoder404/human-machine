export type CallStatus =
  | "initiated"
  | "ringing"
  | "answered"
  | "human"
  | "machine"
  | "hungup"
  | "failed";

export interface Call {
  id: string;
  userId?: string | null;
  to: string;
  strategy: string;
  status: CallStatus;
  twilioCallSid?: string | null;
  startedAt?: string | null;
  answeredAt?: string | null;
  endedAt?: string | null;
  durationSec?: number | null;
  createdAt: string;
}
