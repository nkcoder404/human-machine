"use client";
import React, { useState, useEffect, useRef } from "react";

export default function CallControls() {
  const [to, setTo] = useState("");
  const [strategy, setStrategy] = useState("twilio-native");
  const [status, setStatus] = useState("idle");
  const esRef = useRef<EventSource | null>(null);

  async function dial(e: React.FormEvent) {
    e.preventDefault();
    setStatus("dialing");
    const res = await fetch("/api/calls", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ to, strategy }),
    });
    const json = await res.json();
    const callId = json.callId || json.call_id || json.sid || null;
    if (!callId) {
      setStatus("failed");
      return;
    }

    if (esRef.current) {
      esRef.current.close();
      esRef.current = null;
    }
    const es = new EventSource(`/api/realtime?callId=${encodeURIComponent(callId)}`);
    es.onmessage = (ev) => {
      try {
        const msg = JSON.parse(ev.data);
        if (msg.type === "call.status") setStatus(msg.payload.status);
        if (msg.type === "amd.result") setStatus(`${msg.payload.label} (${(msg.payload.confidence||0).toFixed(2)})`);
      } catch (e) { console.warn("sse parse", e); }
    };
    es.onerror = () => {};
    esRef.current = es;
    setStatus("started");
  }

  useEffect(() => { return () => { if (esRef.current) esRef.current.close(); }; }, []);

  return (
    <form onSubmit={dial}>
      <label>Number<input value={to} onChange={(e) => setTo(e.target.value)} placeholder="+1..." /></label>
      <label>Strategy
        <select value={strategy} onChange={(e) => setStrategy(e.target.value)}>
          <option value="twilio-native">Twilio Native</option>
          <option value="jambonz">Jambonz</option>
          <option value="huggingface">Hugging Face</option>
          <option value="gemini">Gemini Flash</option>
        </select>
      </label>
      <button type="submit">Dial Now</button>
      <div>status: {status}</div>
    </form>
  );
}
