// ...existing code...
"use client";
import CallControls from '../components/CallControls';
import CallAnalyzer from '../components/CallAnalyzer';
import { useAMD } from '../hooks/useAMD';

const CallControlsAny = CallControls as any;

export default function Page() {
  const { status, dial } = useAMD();
  return (
    <section>
      <h2>Dial</h2>
      <CallControlsAny status={status} onDial={dial} />
      <h3>Call status</h3>
      <CallAnalyzer callStatus={status} />
    </section>
  );
}