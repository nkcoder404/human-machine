export interface Call {
  id: string;
  from: string;
  to: string;
  status: 'pending' | 'in-progress' | 'completed' | 'failed';
  startTime: Date;
  endTime?: Date;
}

export interface AMDStrategy {
  id: string;
  name: string;
  description: string;
  execute: (audioData: any) => boolean;
}

export interface TwilioResponse {
  callSid: string;
  status: string;
  from: string;
  to: string;
  duration?: number;
  errorMessage?: string;
}

export interface User {
  id: string;
  name: string;
  phoneNumber: string;
}