export interface AMDResult {
  id: string;
  callId: string;
  label: "human" | "voicemail" | "unknown";
  confidence: number;
  detector?: string | null;
  details?: any;
  createdAt: string;
}
