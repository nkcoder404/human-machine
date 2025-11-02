export interface CallHistory {
  id: string;
  targetNumber: string;
  strategy: string;
  status: 'completed' | 'failed' | 'voicemail' | 'human';
  timestamp: Date;
}

export interface DialFormValues {
  targetNumber: string;
  strategy: string;
}

export interface AMDResult {
  label: 'human' | 'voicemail';
  confidence: number;
}

export interface TwilioCallResponse {
  callSid: string;
  status: string;
  from: string;
  to: string;
}